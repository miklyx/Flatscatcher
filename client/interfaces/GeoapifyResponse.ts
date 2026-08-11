export interface GeoapifyResponse {
  features: Array<{
    geometry: {
      coordinates: [number, number];
    };
  }>;
}