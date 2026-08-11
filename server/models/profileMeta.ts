import pool from '../db/index';
import type { ApplyBody } from '../interfaces/ApplyBody';
import type { CoordinatesBody } from '../interfaces/CoordinatesBody';
import type { ProfileMetaRow } from '../interfaces/ProfileMetaRow';
import type { ProfileMetaUpdateBody } from '../interfaces/ProfileMetaUpdateBody';
import type { UserIdQuery } from '../interfaces/UserIdQuery';

export async function getProfileMeta(data: UserIdQuery): Promise<ProfileMetaRow | undefined> {
  const res = await pool.query<ProfileMetaRow>(
    'SELECT id, price_max, size_min, district, rooms_min from profilemeta where id = $1',
    [data.user_id]
  );
  return res.rows[0];
}

export async function updatePreferences(data: ProfileMetaUpdateBody): Promise<unknown> {
  const sql = 'select flat_id, preferred from updatepreferences($1, $2, $3, $4)';
  const values = [data.max_price, data.min_size, data.distr, data.user_id];
  return pool.query(sql, values);
}

export async function apply(data: ApplyBody): Promise<unknown> {
  const sql = 'update flatsmeta set applied = 1 where id = $1 and user_id = $2';
  const values = [data.flat_id, data.user_id];
  return pool.query(sql, values);
}

export async function pushCoordinates(data: CoordinatesBody): Promise<unknown> {
  const sql = 'update flatsmeta set latitude = $3, longtitude = $4 where id = $1 and user_id = $2';
  const values = [data.flat_id, data.user_id, data.latitude, data.longtitude];
  return pool.query(sql, values);
}