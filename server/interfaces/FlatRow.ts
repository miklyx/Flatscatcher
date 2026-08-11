import type { FlagValue, NumericValue, TextValue } from './ValueTypes';

export interface FlatRow {
  id: number;
  image: TextValue;
  url: TextValue;
  title: TextValue;
  price: NumericValue;
  size: NumericValue;
  rooms: NumericValue;
  address: TextValue;
  applied: FlagValue;
  preferred: FlagValue;
  fulladr: TextValue;
  latitude: NumericValue;
  longitude: NumericValue;
}