import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

/**
 * Rutas de la aplicación.
 * Cada vista se carga con lazy loading (loadComponent), así el navegador
 * solo descarga el código de la página cuando el usuario entra a ella.
 */
export const routes: Routes = [
  {
    path: '',
    title: 'MotoCompare',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomePage),
  },
  {
    path: 'motocicletas',
    title: 'Catálogo | MotoCompare',
    loadComponent: () => import('./pages/catalog/catalog').then((m) => m.CatalogPage),
  },
  {
    path: 'motocicletas/:id',
    title: 'Detalle | MotoCompare',
    loadComponent: () => import('./pages/moto-detail/moto-detail').then((m) => m.MotoDetailPage),
  },
  {
    path: 'comparador',
    title: 'Comparador | MotoCompare',
    loadComponent: () => import('./pages/compare/compare').then((m) => m.ComparePage),
  },
  {
    path: 'marcas',
    title: 'Marcas y concesionarios | MotoCompare',
    loadComponent: () => import('./pages/brands/brands').then((m) => m.BrandsPage),
  },
  {
    path: 'favoritos',
    title: 'Favoritos | MotoCompare',
    loadComponent: () => import('./pages/favorites/favorites').then((m) => m.FavoritesPage),
  },
  {
    path: 'guias',
    title: 'Guías | MotoCompare',
    loadComponent: () => import('./pages/guides/guides').then((m) => m.GuidesPage),
  },
  {
    path: 'mi-garaje',
    title: 'Mi Garaje | MotoCompare',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/garage/garage').then((m) => m.GaragePage),
  },
  {
    path: 'login',
    title: 'Iniciar sesión | MotoCompare',
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginPage),
  },
  {
    path: 'registro',
    title: 'Registro | MotoCompare',
    loadComponent: () => import('./pages/register/register').then((m) => m.RegisterPage),
  },
  {
    path: 'sobre-el-sitio',
    title: 'Sobre el sitio | MotoCompare',
    loadComponent: () => import('./pages/about/about').then((m) => m.AboutPage),
  },
  {
    path: '**',
    title: 'Página no encontrada | MotoCompare',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
