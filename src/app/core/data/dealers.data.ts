import { Dealer, GeoPoint } from '../models/geo.model';

/**
 * Sedes de ejemplo. Son datos ficticios con coordenadas aproximadas
 * de cada ciudad, usados solo para demostrar la geolocalización.
 */
export const DEALERS: Dealer[] = [
  {
    id: 'bog-norte',
    name: 'MotoCompare Store Bogotá Norte',
    city: 'Bogotá',
    address: 'Autopista Norte con calle 127',
    lat: 4.7035,
    lng: -74.0539,
    brands: ['KTM', 'BMW', 'Triumph', 'Kawasaki'],
  },
  {
    id: 'bog-sur',
    name: 'MotoCompare Store Bogotá Américas',
    city: 'Bogotá',
    address: 'Avenida Américas con carrera 68',
    lat: 4.6286,
    lng: -74.1199,
    brands: ['Yamaha', 'Honda', 'Bajaj', 'Suzuki'],
  },
  {
    id: 'med-poblado',
    name: 'MotoCompare Store Medellín',
    city: 'Medellín',
    address: 'Avenida Las Vegas, El Poblado',
    lat: 6.2006,
    lng: -75.5783,
    brands: ['KTM', 'Royal Enfield', 'Kawasaki', 'CFMoto', 'Honda'],
  },
  {
    id: 'cal-sur',
    name: 'MotoCompare Store Cali',
    city: 'Cali',
    address: 'Calle 5 con carrera 66',
    lat: 3.4214,
    lng: -76.5405,
    brands: ['Yamaha', 'Suzuki', 'Honda', 'Royal Enfield'],
  },
  {
    id: 'baq-norte',
    name: 'MotoCompare Store Barranquilla',
    city: 'Barranquilla',
    address: 'Carrera 51B con calle 84',
    lat: 11.0059,
    lng: -74.8111,
    brands: ['Bajaj', 'CFMoto', 'Yamaha', 'Kawasaki'],
  },
  {
    id: 'bga-cabecera',
    name: 'MotoCompare Store Bucaramanga',
    city: 'Bucaramanga',
    address: 'Carrera 33, Cabecera del Llano',
    lat: 7.1166,
    lng: -73.1077,
    brands: ['Honda', 'Suzuki', 'Bajaj', 'Triumph'],
  },
  {
    id: 'per-centro',
    name: 'MotoCompare Store Pereira',
    city: 'Pereira',
    address: 'Avenida 30 de Agosto',
    lat: 4.8133,
    lng: -75.6961,
    brands: ['KTM', 'Yamaha', 'Royal Enfield'],
  },
  {
    id: 'ctg-bocagrande',
    name: 'MotoCompare Store Cartagena',
    city: 'Cartagena',
    address: 'Avenida Pedro de Heredia',
    lat: 10.4083,
    lng: -75.5194,
    brands: ['Honda', 'BMW', 'CFMoto'],
  },
  {
    id: 'mzl-cable',
    name: 'MotoCompare Store Manizales',
    city: 'Manizales',
    address: 'Avenida Santander, sector El Cable',
    lat: 5.0563,
    lng: -75.4872,
    brands: ['Yamaha', 'Honda', 'KTM', 'Suzuki', 'Royal Enfield'],
  },
];

/** Centro aproximado de cada ciudad (punto de partida cuando no hay GPS). */
export const CITY_CENTERS: Record<string, GeoPoint> = {
  Bogotá: { lat: 4.711, lng: -74.0721 },
  Medellín: { lat: 6.2442, lng: -75.5812 },
  Cali: { lat: 3.4516, lng: -76.532 },
  Barranquilla: { lat: 10.9685, lng: -74.7813 },
  Bucaramanga: { lat: 7.1193, lng: -73.1227 },
  Pereira: { lat: 4.8087, lng: -75.6906 },
  Cartagena: { lat: 10.391, lng: -75.4794 },
  Manizales: { lat: 5.0703, lng: -75.5138 },
};

export const CITIES: string[] = Object.keys(CITY_CENTERS);
