export interface Guide {
  id: string;
  title: string;
  summary: string;
  points: string[];
}

export const GUIDES: Guide[] = [
  {
    id: 'primera-moto',
    title: 'Cómo elegir tu primera moto',
    summary: 'Tres preguntas antes de mirar el precio.',
    points: [
      'Define el uso real: ciudad, carretera, trocha o una mezcla.',
      'Prueba la altura del asiento: debes apoyar bien al menos la punta de ambos pies.',
      'Mira el costo total: precio + SOAT + mantenimiento anual + consumo.',
      'Usa el Comparador para poner 2 o 3 opciones lado a lado.',
    ],
  },
  {
    id: 'licencia',
    title: 'Licencia de conducción',
    summary: 'Qué categoría necesitas en Colombia.',
    points: [
      'Categoría A1: motocicletas de hasta 125 cc.',
      'Categoría A2: motocicletas de más de 125 cc.',
      'El examen se presenta en un Centro de Reconocimiento de Conductores y un CEA autorizado.',
    ],
  },
  {
    id: 'documentos',
    title: 'Documentos al día',
    summary: 'SOAT y revisión técnico-mecánica.',
    points: [
      'El SOAT es obligatorio y se renueva cada año.',
      'Las motos nuevas hacen su primera revisión técnico-mecánica a los 2 años de matriculadas; luego es anual.',
      'Lleva siempre la licencia de tránsito (tarjeta de propiedad) y tu licencia de conducción.',
    ],
  },
  {
    id: 'mantenimiento',
    title: 'Mantenimiento básico',
    summary: 'Lo mínimo para que la moto dure.',
    points: [
      'Cambia el aceite según el manual (muchas motos lo piden cada 3.000 a 5.000 km).',
      'Revisa la presión de las llantas cada semana.',
      'Limpia y lubrica la cadena cada 500 a 1.000 km, o después de rodar con lluvia.',
      'Registra cada tarea en Mi Garaje para llevar el control de costos.',
    ],
  },
  {
    id: 'equipo',
    title: 'Equipo de protección',
    summary: 'Lo que siempre debes llevar puesto.',
    points: [
      'Casco certificado y bien ajustado: es lo más importante.',
      'Guantes, chaqueta con protecciones y botas que cubran el tobillo.',
      'Chaleco o prendas reflectivas para rodar de noche.',
    ],
  },
];
