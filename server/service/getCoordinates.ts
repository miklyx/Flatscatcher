import dotenv from 'dotenv';
import pool from '../db/index';

interface AddressRow {
  id: number;
  adr: string;
}

interface CoordinatesPayload {
  flat_id: number;
  latitude: number;
  longitude: number;
}

interface GeoResponse {
  features: Array<{
    geometry: {
      coordinates: [number, number];
    };
  }>;
}

dotenv.config({ path: '../../.env' });

const getAddressesFromDatabase = async (): Promise<AddressRow[]> => {
  try {
    const sql = `select clr.id, clr.address as adr
    FROM clear clr
    join dm_wng_clr dm
    on dm.id = clr.id and dm.adr is not null
    join flatsmeta f
    on f.id = clr.id
    where dm.adr is not null
    and f.preferred = 1
    order by clr.id desc`;
    const result = await pool.query<AddressRow>(sql);
    return result.rows;
  } catch (error) {
    console.error('err get:', error);
    throw error;
  }
};

const fetchCoordinatesForAddress = async (address: string): Promise<[number, number]> => {
  try {
    return await getCoordinates(address);
  } catch (error) {
    console.error(`err read ${address}:`, error);
    throw error;
  }
};

const getCoordinates = async (adr: string): Promise<[number, number]> => {
  try {
    const geoURL = process.env.GEOURL;
    const apiAdr = process.env.GEOAPI;

    if (!geoURL || !apiAdr) {
      throw new Error('Missing GEOURL or GEOAPI environment variables');
    }

    const response = await fetch(`${geoURL}${adr}&${apiAdr}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = (await response.json()) as GeoResponse;
    return data.features[0].geometry.coordinates;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const pushCoordinatesOnceModel = async (data: CoordinatesPayload): Promise<void> => {
  const sql = 'update flatsmeta set latitude = $2, longitude = $3 where id = $1';
  const values = [data.flat_id, data.latitude, data.longitude];
  try {
    await pool.query(sql, values);
    console.log('GOOD');
  } catch (error) {
    console.error('write err:', error);
    throw error;
  }
};

const fetchAndStoreData = async (): Promise<void> => {
  try {
    const addresses = await getAddressesFromDatabase();
    for (const address of addresses) {
      const coordinates = await fetchCoordinatesForAddress(address.adr);
      const toPass: CoordinatesPayload = {
        flat_id: address.id,
        latitude: coordinates[0],
        longitude: coordinates[1],
      };

      console.log(toPass);
      await pushCoordinatesOnceModel(toPass);
    }

    console.log('write ok');
  } catch (error) {
    console.error('err:', error);
  }
};

fetchAndStoreData();