export type FlatFieldValue = number | string | null;

export interface Flat {
  id: number;
  image: string | null;
  url: string | null;
  title: string | null;
  price: FlatFieldValue;
  size: FlatFieldValue;
  rooms: FlatFieldValue;
  address: string | null;
  applied: boolean | number | null;
  preferred: boolean | number | null;
  fulladr: string | null;
  latitude: FlatFieldValue;
  longitude: FlatFieldValue;
}