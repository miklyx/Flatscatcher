import pool from '../db/index';
import type { ProfileRow } from '../interfaces/ProfileRow';
import type { ProfileUpdateBody } from '../interfaces/ProfileUpdateBody';
import type { UserIdQuery } from '../interfaces/UserIdQuery';

export async function getProfile(data: UserIdQuery): Promise<ProfileRow | undefined> {
  const res = await pool.query<ProfileRow>(
    'SELECT id, pic_url, first_name, last_name, email, phone from profile where id = $1',
    [data.user_id]
  );
  return res.rows[0];
}

export async function updateProfile(data: ProfileUpdateBody): Promise<unknown> {
  const sql = `update profile
                set first_name = $1, last_name = $2, phone = $3
                where id = $4`;
  const values = [data.first_name, data.last_name, data.phone, data.user_id];
  return pool.query(sql, values);
}