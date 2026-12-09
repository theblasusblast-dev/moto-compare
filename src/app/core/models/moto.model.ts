export type MotoCategory =
  | 'Naked'
  | 'Deportiva'
  | 'Adventure'
  | 'Clásica'
  | 'Urbana'
  | 'Doble propósito';

/** Ficha de una motocicleta del catálogo. */
export interface Moto {
  id: string;
  brand: string;
  model: string;
  category: MotoCategory;
  /** Precio de referencia en pesos colombianos (COP). */
  price: number;
  displacementCc: number;
  powerHp: number;
  torqueNm: number;
  weightKg: number;
  tankL: number;
  /** Consumo aproximado en km por litro. */
  consumptionKmL: number;
  /** Costo estimado de mantenimiento al año (COP). */
  maintenanceCostYear: number;
  /** Ruta de la imagen dentro de /public. */
  image: string;
  description: string;
}

export interface Brand {
  name: string;
  country: string;
  tagline: string;
}
