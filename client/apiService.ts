import type { Flat } from './interfaces/Flat';
import type { GeoCoordinates } from './interfaces/GeoCoordinates';
import type { GeoapifyResponse } from './interfaces/GeoapifyResponse';
import type { ProfileMetaUpdateRequest } from './interfaces/ProfileMetaUpdateRequest';
import type { ProfileUpdateRequest } from './interfaces/ProfileUpdateRequest';
import type { PushCoordinatesRequest } from './interfaces/PushCoordinatesRequest';
import type { UserData } from './interfaces/UserData';
import type { UserPreferences } from './interfaces/UserPreferences';
import type { UserStats } from './interfaces/UserStats';

declare const process: {
  env: Record<string, string | undefined>;
};

const API_URL = process.env.BE_URL ?? '';
const JSON_HEADERS = { 'Content-Type': 'application/json' } as const;
const GEO_URL = 'https://api.geoapify.com/v1/geocode/search?text=';
const GEO_API_KEY = process.env.EXPO_PUBLIC_GEOAPIFY_API_KEY ?? '';

async function requestJson<T>(url: string, init: RequestInit): Promise<T | undefined> {
  try {
    const response = await fetch(url, init);
    return (await response.json()) as T;
  } catch (error) {
    console.log(error);
    return undefined;
  }
}

async function requestText(url: string, init: RequestInit): Promise<string | undefined> {
  try {
    const response = await fetch(url, init);
    return await response.text();
  } catch (error) {
    console.log(error);
    return undefined;
  }
}

export async function onLogin(userId: string | number): Promise<UserData | undefined> {
  return requestJson<UserData>(`${API_URL}/profile?user_id=${userId}`, {
    method: 'GET',
    headers: JSON_HEADERS,
  });
}

export async function getStats(userId: string | number): Promise<UserStats | undefined> {
  return requestJson<UserStats>(`${API_URL}/stats?user_id=${userId}`, {
    method: 'GET',
    headers: JSON_HEADERS,
  });
}

export async function getPreferences(userId: string | number): Promise<UserPreferences | undefined> {
  return requestJson<UserPreferences>(`${API_URL}/profileMeta?user_id=${userId}`, {
    method: 'GET',
    headers: JSON_HEADERS,
  });
}

export async function updateProfilMetaOnLogin(userId: string | number): Promise<string | undefined> {
  return requestText(`${API_URL}/login`, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({
      user_id: userId,
    }),
  });
}

export async function applyTo(flatId: number | string, userId: string | number): Promise<string | undefined> {
  return requestText(`${API_URL}/apply`, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({
      flat_id: flatId,
      user_id: userId,
    }),
  });
}

export async function getFlats(): Promise<Flat[] | undefined> {
  return requestJson<Flat[]>(`${API_URL}/flats`, {
    method: 'GET',
    headers: JSON_HEADERS,
  });
}

export async function onLogout(): Promise<void> {
  try {
    console.log('logged out');
  } catch (error) {
    console.log(error);
  }
}

export async function updateProfile(
  firstName: string,
  lastName: string,
  phone: string,
  userId: string | number
): Promise<string | undefined> {
  const payload: ProfileUpdateRequest = {
    firstName,
    lastName,
    phone,
    userId,
  };

  return requestText(`${API_URL}/profile`, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({
      first_name: payload.firstName,
      last_name: payload.lastName,
      phone: payload.phone,
      user_id: payload.userId,
    }),
  });
}

export async function updateProfileMeta(
  maxPrice: number | string,
  minSize: number | string,
  district: string,
  userId: string | number
): Promise<string | undefined> {
  const payload: ProfileMetaUpdateRequest = {
    maxPrice,
    minSize,
    district,
    userId,
  };

  return requestText(`${API_URL}/profileMeta`, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({
      max_price: payload.maxPrice,
      min_size: payload.minSize,
      distr: payload.district,
      user_id: payload.userId,
    }),
  });
}

export async function getCoordinates(flatId: number | string, adr: string): Promise<GeoCoordinates | undefined> {
  try {
    if (!GEO_API_KEY) {
      console.warn('EXPO_PUBLIC_GEOAPIFY_API_KEY is not set');
      return undefined;
    }

    const response = await fetch(`${GEO_URL}${encodeURIComponent(adr)}&apiKey=${GEO_API_KEY}`, {
      method: 'GET',
      headers: JSON_HEADERS,
    });
    const data = (await response.json()) as GeoapifyResponse;
    const coordinates = data.features[0]?.geometry.coordinates;

    if (!coordinates) {
      return undefined;
    }

    return {
      latitude: coordinates[0],
      longitude: coordinates[1],
    };
  } catch (error) {
    console.log(error);
    return undefined;
  }
}

export async function pushCoordinates(
  flatId: number | string,
  userId: string | number,
  latitude: number,
  longtitude: number
): Promise<string | undefined> {
  const payload: PushCoordinatesRequest = {
    flatId,
    userId,
    coordinates: {
      latitude,
      longitude: longtitude,
    },
  };

  return requestText(`${API_URL}/coordinates`, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify({
      flat_id: payload.flatId,
      user_id: payload.userId,
      latitude: payload.coordinates.latitude,
      longtitude: payload.coordinates.longitude,
    }),
  });
}