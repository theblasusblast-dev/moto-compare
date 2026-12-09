import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { MaintenanceTask, TaskStatus } from '../../core/models/garage.model';
import { Moto } from '../../core/models/moto.model';
import { AuthService } from '../../core/services/auth.service';
import { GarageService } from '../../core/services/garage.service';
import { MotoService } from '../../core/services/moto.service';
import { CopCurrencyPipe } from '../../shared/pipes/cop-currency.pipe';
import { ImgFallbackDirective } from '../../shared/directives/img-fallback.directive';

interface Column {
  status: TaskStatus;
  title: string;
  icon: string;
}

const CURRENT_YEAR = new Date().getFullYear();

@Component({
  selector: 'app-garage',
  imports: [ReactiveFormsModule, CdkDropListGroup, CdkDropList, CdkDrag, CopCurrencyPipe, ImgFallbackDirective],
  templateUrl: './garage.html',
  styleUrl: './garage.scss',
})
export class GaragePage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly motoService = inject(MotoService);
  protected readonly garage = inject(GarageService);
  protected readonly auth = inject(AuthService);

  protected readonly catalog = toSignal(this.motoService.getAll(), { initialValue: [] as Moto[] });
  protected readonly maxYear = CURRENT_YEAR + 1;
  protected readonly showTaskForm = signal(false);

  protected readonly columns: Column[] = [
    { status: 'pendiente', title: 'Pendiente', icon: '📝' },
    { status: 'en-taller', title: 'En taller', icon: '🔧' },
    { status: 'listo', title: 'Listo', icon: '✅' },
  ];

  protected readonly motoForm = this.fb.group({
    motoId: ['', Validators.required],
    year: [CURRENT_YEAR, [Validators.required, Validators.min(1990), Validators.max(CURRENT_YEAR + 1)]],
    km: [0, [Validators.required, Validators.min(0)]],
  });

  protected readonly taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    garageMotoUid: ['', Validators.required],
    cost: [0, [Validators.required, Validators.min(0)]],
  });

  /** Motos del garaje con su ficha del catálogo. */
  protected readonly myMotos = computed(() =>
    this.garage.motos().map((owned) => ({ ...owned, moto: this.motoService.getById(owned.motoId) })),
  );

  protected readonly yearlyCost = computed(() =>
    this.myMotos().reduce((sum, owned) => sum + (owned.moto?.maintenanceCostYear ?? 0), 0),
  );

  protected readonly pendingCost = computed(() =>
    this.garage
      .tasks()
      .filter((task) => task.status !== 'listo')
      .reduce((sum, task) => sum + task.cost, 0),
  );

  protected tasksFor(status: TaskStatus): MaintenanceTask[] {
    return this.garage.tasksByStatus(status);
  }

  protected motoName(garageMotoUid: string): string {
    const owned = this.myMotos().find((item) => item.uid === garageMotoUid);
    return owned?.moto ? `${owned.moto.brand} ${owned.moto.model}` : 'Moto';
  }

  protected addMoto(): void {
    if (this.motoForm.invalid) {
      this.motoForm.markAllAsTouched();
      return;
    }
    const { motoId, year, km } = this.motoForm.getRawValue();
    this.garage.addMoto(motoId, year, km);
    this.motoForm.reset({ motoId: '', year: CURRENT_YEAR, km: 0 });
  }

  protected addTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }
    const { title, garageMotoUid, cost } = this.taskForm.getRawValue();
    this.garage.addTask(title.trim(), garageMotoUid, cost);
    this.taskForm.reset({ title: '', garageMotoUid, cost: 0 });
  }

  /** Drag and drop entre columnas del tablero. */
  protected onTaskDrop(event: CdkDragDrop<TaskStatus, TaskStatus, MaintenanceTask>): void {
    this.garage.moveTask(event.item.data.uid, event.container.data, event.currentIndex);
  }

  /** Alternativa sin arrastrar (móvil o teclado). */
  protected onStatusSelect(task: MaintenanceTask, event: Event): void {
    this.garage.moveTask(task.uid, (event.target as HTMLSelectElement).value as TaskStatus);
  }
}
