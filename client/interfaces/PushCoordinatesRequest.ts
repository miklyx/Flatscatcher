import type { GeoCoordinates } from './GeoCoordinates';

export interface PushCoordinatesRequest {
  flatId: number | string;
  userId: string | number;
  coordinates: GeoCoordinates;
}