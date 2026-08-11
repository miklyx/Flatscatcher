import type { TextValue } from './ValueTypes';

export interface ProfileRow {
  id: string;
  pic_url: TextValue;
  first_name: TextValue;
  last_name: TextValue;
  email: TextValue;
  phone: TextValue;
}