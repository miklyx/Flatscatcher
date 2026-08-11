import type { ApplyBody } from './ApplyBody';

export interface CoordinatesBody extends ApplyBody {
  latitude: number | string;
  longtitude: number | string;
}