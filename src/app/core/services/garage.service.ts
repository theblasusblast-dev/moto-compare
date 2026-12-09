import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { GarageMoto, GarageState, MaintenanceTask, TaskStatus } from '../models/garage.model';
import { AuthService } from './auth.service';
import { LocalStoreService } from './local-store.service';

const EMPTY_GARAGE: GarageState = { motos: [], tasks: [] };

/** Id único simple (crypto.randomUUID solo existe en https/localhost). */
const createId = (): string => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Motos del usuario y tablero de mantenimiento. Se guarda por usuario. */
@Injectable({ providedIn: 'root' })
export class GarageService {
  private readonly store = inject(LocalStoreService);
  private readonly auth = inject(AuthService);
  private readonly state = signal<GarageState>(EMPTY_GARAGE);

  readonly motos = computed(() => this.state().motos);
  readonly tasks = computed(() => this.state().tasks);

  constructor() {
    // Cada vez que cambia el usuario con sesión, se carga su propio garaje.
    effect(() => {
      const key = this.storageKey();
      this.state.set(key ? this.store.read<GarageState>(key, EMPTY_GARAGE) : EMPTY_GARAGE);
    });
  }

  tasksByStatus(status: TaskStatus): MaintenanceTask[] {
    return this.tasks().filter((task) => task.status === status);
  }

  addMoto(motoId: string, year: number, km: number): void {
    const moto: GarageMoto = { uid: createId(), motoId, year, km };
    this.update({ ...this.state(), motos: [...this.motos(), moto] });
  }

  removeMoto(uid: string): void {
    this.update({
      motos: this.motos().filter((moto) => moto.uid !== uid),
      tasks: this.tasks().filter((task) => task.garageMotoUid !== uid),
    });
  }

  addTask(title: string, garageMotoUid: string, cost: number): void {
    const task: MaintenanceTask = {
      uid: createId(),
      title,
      garageMotoUid,
      cost,
      status: 'pendiente',
    };
    this.update({ ...this.state(), tasks: [...this.tasks(), task] });
  }

  /** Mueve una tarea a otra columna y/o posición (drag and drop o selector). */
  moveTask(uid: string, status: TaskStatus, index?: number): void {
    const task = this.tasks().find((current) => current.uid === uid);
    if (!task) {
      return;
    }
    const others = this.tasks().filter((current) => current.uid !== uid);
    const moved: MaintenanceTask = { ...task, status };
    const sameColumn = others.filter((current) => current.status === status);
    const target = index === undefined ? undefined : sameColumn[index];
    const insertAt = target ? others.indexOf(target) : others.length;
    others.splice(insertAt, 0, moved);
    this.update({ ...this.state(), tasks: others });
  }

  removeTask(uid: string): void {
    this.update({ ...this.state(), tasks: this.tasks().filter((task) => task.uid !== uid) });
  }

  private update(next: GarageState): void {
    this.state.set(next);
    const key = this.storageKey();
    if (key) {
      this.store.write(key, next);
    }
  }

  private storageKey(): string | null {
    const user = this.auth.currentUser();
    return user ? `mc_garage_${user.email}` : null;
  }
}
