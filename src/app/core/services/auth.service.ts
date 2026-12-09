import { Injectable, computed, inject, signal } from '@angular/core';
import { LoginCredentials, SessionUser, User } from '../models/user.model';
import { CookieStorageService } from './cookie-storage.service';
import { COOKIE_NAMES, CookieConsentService } from './cookie-consent.service';
import { LocalStoreService } from './local-store.service';

const USERS_KEY = 'mc_users';
const REMEMBER_DAYS = 30;

/**
 * Registro, login y sesión.
 * - Usuarios: localStorage (no hay backend).
 * - Sesión: cookie de sesión "mc_session" (se borra al cerrar sesión).
 * - "Recordarme": cookie "mc_remember_email" por 30 días (si se aceptaron cookies).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly store = inject(LocalStoreService);
  private readonly cookies = inject(CookieStorageService);
  private readonly consent = inject(CookieConsentService);

  private readonly user = signal<SessionUser | null>(this.restoreSession());

  readonly currentUser = this.user.asReadonly();
  readonly isLoggedIn = computed(() => this.user() !== null);

  /** Devuelve false si el correo ya estaba registrado. */
  register(newUser: User): boolean {
    const users = this.getUsers();
    const email = newUser.email.trim().toLowerCase();
    if (users.some((user) => user.email === email)) {
      return false;
    }
    this.store.write(USERS_KEY, [...users, { ...newUser, email }]);
    return true;
  }

  /** Verifica las credenciales contra los usuarios registrados. */
  login({ email, password, remember }: LoginCredentials): boolean {
    const normalized = email.trim().toLowerCase();
    const found = this.getUsers().find(
      (user) => user.email === normalized && user.password === password,
    );
    if (!found) {
      return false;
    }

    this.cookies.set(COOKIE_NAMES.session, found.email);
    if (remember && this.consent.optionalAllowed()) {
      this.cookies.set(COOKIE_NAMES.rememberEmail, found.email, REMEMBER_DAYS);
    } else if (!remember) {
      this.cookies.delete(COOKIE_NAMES.rememberEmail);
    }

    this.user.set(this.toSessionUser(found));
    return true;
  }

  logout(): void {
    this.cookies.delete(COOKIE_NAMES.session);
    this.user.set(null);
  }

  rememberedEmail(): string {
    return this.cookies.get(COOKIE_NAMES.rememberEmail) ?? '';
  }

  private restoreSession(): SessionUser | null {
    const email = this.cookies.get(COOKIE_NAMES.session);
    const found = email ? this.getUsers().find((user) => user.email === email) : undefined;
    return found ? this.toSessionUser(found) : null;
  }

  private getUsers(): User[] {
    return this.store.read<User[]>(USERS_KEY, []);
  }

  private toSessionUser({ name, email, city }: User): SessionUser {
    return { name, email, city };
  }
}
