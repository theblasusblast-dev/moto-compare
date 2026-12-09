export type TaskStatus = 'pendiente' | 'en-taller' | 'listo';

/** Moto que el usuario registró en su garaje. */
export interface GarageMoto {
  uid: string;
  motoId: string;
  year: number;
  km: number;
}

/** Tarea de mantenimiento que se mueve entre columnas con drag and drop. */
export interface MaintenanceTask {
  uid: string;
  title: string;
  garageMotoUid: string;
  cost: number;
  status: TaskStatus;
}

export interface GarageState {
  motos: GarageMoto[];
  tasks: MaintenanceTask[];
}
