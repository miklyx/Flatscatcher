export type UserPreferenceValue = number | string | null;

export interface UserPreferences {
  id: string;
  price_max: UserPreferenceValue;
  size_min: UserPreferenceValue;
  district: string | null;
  rooms_min: UserPreferenceValue;
}