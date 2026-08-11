import type { TextValue } from './ValueTypes';

export interface ProfileMetaRow {
  id: string;
  price_max: number | null;
  size_min: number | null;
  district: TextValue;
  rooms_min: number | null;
}