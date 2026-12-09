import { Injectable } from '@angular/core';

export interface CookieEntry {
  name: string;
  value: string;
}

/**
 * Servicio para manejar cookies del navegador: guardar, leer y eliminar.
 * Todo el acceso a document.cookie pasa por aquí.
 */
@Injectable({ providedIn: 'root' })
export class CookieStorageService {
  /** Guarda una cookie. Si no se indican días, dura lo que dure la sesión del navegador. */
  set(name: string, value: string, days?: number): void {
    let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; path=/; SameSite=Lax`;
    if (days !== undefined) {
      const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
      cookie += `; expires=${expires.toUTCString()}`;
    }
    document.cookie = cookie;
  }

  /** Lee una cookie por nombre; devuelve null si no existe. */
  get(name: string): string | null {
    const entry = this.getAll().find((cookie) => cookie.name === name);
    return entry ? entry.value : null;
  }

  /** Elimina una cookie poniéndole una fecha de expiración en el pasado. */
  delete(name: string): void {
    document.cookie = `${encodeURIComponent(name)}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
  }

  /** Lista todas las cookies visibles para la página. */
  getAll(): CookieEntry[] {
    if (!document.cookie) {
      return [];
    }
    return document.cookie.split('; ').map((pair) => {
      const separator = pair.indexOf('=');
      return {
        name: decodeURIComponent(pair.substring(0, separator)),
        value: decodeURIComponent(pair.substring(separator + 1)),
      };
    });
  }
}
