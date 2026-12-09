/** Usuario guardado en localStorage (proyecto académico sin backend). */
export interface User {
  name: string;
  email: string;
  city: string;
  password: string;
}

/** Datos públicos del usuario con sesión iniciada (sin contraseña). */
export type SessionUser = Omit<User, 'password'>;

export interface LoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}
