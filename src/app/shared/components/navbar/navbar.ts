import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);
  protected readonly menuOpen = signal(false);

  protected readonly items: NavItem[] = [
    { label: 'Motocicletas', path: '/motocicletas' },
    { label: 'Comparador', path: '/comparador' },
    { label: 'Marcas', path: '/marcas' },
    { label: 'Favoritos', path: '/favoritos' },
    { label: 'Guías', path: '/guias' },
    { label: 'Mi Garaje', path: '/mi-garaje' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected logout(): void {
    this.auth.logout();
    this.closeMenu();
    this.router.navigateByUrl('/');
  }
}
