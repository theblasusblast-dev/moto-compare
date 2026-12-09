# MotoCompare

Proyecto final de **Técnicas de Programación Frontend**: la página del mockup construida en Angular.
MotoCompare permite descubrir, comparar y administrar motos desde un mismo lugar.

## Integrantes

- Sebastián Felipe Marlés Betancourt
- Luis Alejandro Gallego Herrera

## Cómo ejecutar

Requisitos: **Node.js 20.19+ o 22.12+** (recomendado 22 LTS) y npm.

```bash
npm install            # instala dependencias (incluye Angular CLI local)
npx ng serve -o        # abre http://localhost:4200
npx ng build           # compilación de producción en dist/
```

En Windows también puedes hacer doble clic en `scripts/instalar.bat` (instala, compila y levanta) o `scripts/levantar.bat` (solo levanta).

Si tienes Angular CLI global (`npm i -g @angular/cli@20`) puedes usar `ng serve` y `ng build` directamente.

> Los datos son quemados (`src/app/core/data`). Las imágenes van en `public/motos/<id>.jpg`; si una falta,
> se muestra una silueta (directiva `appImgFallback`). Para volver a descargarlas: `scripts/descargar-imagenes.bat` (luego reinicia `ng serve`).

## Mockup original

Ver `docs/mockup/` (prototipo en PDF y captura de la página de inicio).

## Requisitos implementados

| Requisito | Dónde está |
|---|---|
| 4+ menús con rutas propias (Angular Router) | `src/app/app.routes.ts` — Motocicletas, Comparador, Marcas, Favoritos, Guías, Mi Garaje |
| Navbar y footer reutilizables, enlace activo resaltado | `shared/components/navbar` (`routerLinkActive="is-active"`), `shared/components/footer` |
| Ruta 404 | `pages/not-found` (ruta `**`) |
| Un componente por vista + lazy loading | `pages/*` cargadas con `loadComponent` |
| Formulario de registro (Reactive Forms) | `pages/register` — obligatorios, correo, longitud, patrón, contraseñas iguales (`password.validators.ts`), mensajes por campo, botón deshabilitado |
| Guardar usuario | `core/services/auth.service.ts` → localStorage `mc_users` |
| Formulario de login | `pages/login` — valida contra usuarios registrados, muestra error, mantiene sesión |
| Guard de ruta | `core/guards/auth.guard.ts` protege `/mi-garaje` (redirige a `/login?returnUrl=...`) |
| Cerrar sesión | botón en la navbar → `AuthService.logout()` |
| Cookies (guardar, leer, eliminar) | `core/services/cookie-storage.service.ts` |
| Banner de aceptación | `shared/components/cookie-banner` + `core/services/cookie-consent.service.ts` |
| Uso real de cookies | sesión `mc_session`, recordar correo `mc_remember_email`, última ciudad `mc_last_city`; lista y borrado en `pages/about` |
| Geolocalización | `core/services/geolocation.service.ts` (Observable + manejo de permiso denegado) usado en `pages/brands`: sede más cercana, distancia (Haversine en `core/utils/geo.utils.ts`) y mapa OpenStreetMap; alternativa manual por ciudad |
| Drag and drop | Angular CDK: `pages/compare` (arrastrar motos a la comparación, reordenar, devolver) y `pages/garage` (tablero de mantenimiento por columnas). Retroalimentación visual (`.cdk-drop-list-receiving`, placeholder, vista previa) y alternativa táctil (botón `+`, selector "Mover a") |
| Responsive | menú hamburguesa ≤1024 px, grids con `auto-fill`, formularios y tablero apilados ≤860 px, sin scroll horizontal |
| Buenas prácticas | servicios para la lógica, interfaces tipadas (`core/models`) sin `any`, componentes pequeños y reutilizables (`MotoCard`, pipe `cop`, directiva `appImgFallback`), lazy loading, variables CSS en `src/styles.scss`, HTML semántico y accesible (`label`, `alt`, `aria-*`, enlace "saltar al contenido"), sin `console.log` |

## Estructura

```
src/app
├── core/            # lógica sin interfaz
│   ├── data/        # datos quemados (motos, sedes, guías)
│   ├── guards/      # authGuard
│   ├── models/      # interfaces TypeScript
│   ├── services/    # auth, cookies, geolocalización, comparador, garaje, favoritos
│   └── utils/       # funciones puras (distancia, URL del mapa)
├── shared/          # piezas reutilizables (navbar, footer, tarjeta, banner, pipe, directiva)
└── pages/           # una carpeta por vista/ruta
```

## Datos

Especificaciones tomadas de fichas técnicas de los fabricantes; precios de referencia aproximados en
Colombia (2026). Consumo y costo de mantenimiento anual son estimaciones. Las sedes son ficticias.
