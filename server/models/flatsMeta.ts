import pool from '../db/index';
import type { ApplyBody } from '../interfaces/ApplyBody';
import type { LoginMetaBody } from '../interfaces/LoginMetaBody';
import type { LoginMetaResult } from '../interfaces/LoginMetaResult';
import type { LogoutMetaBody } from '../interfaces/LogoutMetaBody';
import type { StatsRow } from '../interfaces/StatsRow';

export async function getStats(user: LoginMetaBody): Promise<StatsRow | undefined> {
  const sql = `SELECT lag(dttm) over (order by dttm) as lastvisit,
  total as all,lastcnt as new, applied
  FROM flatsmetagg
  where user_id = $1 ORDER BY dttm desc limit 1`;
  const values = [user.user_id];
  const res = await pool.query<StatsRow>(sql, values);
  return res.rows[0];
}

export async function updateLoginMeta(user: LoginMetaBody): Promise<LoginMetaResult[]> {
  const sql = 'select lastvisit, total, lastcnt, applied, user_id from updatemetafunc($1)';
  const values = [user.user_id];

  const res = await pool.query<LoginMetaResult>(sql, values);
  return res.rows;
}

export async function updateLogoutMeta(user: LogoutMetaBody): Promise<unknown[]> {
  const sql = 'update flatsmeta set shown = 0 where user_id = $1';
  const values = [user.user_id];
  const res = await pool.query(sql, values);
  return res.rows;
}

export async function apply(data: ApplyBody): Promise<unknown[]> {
  const sql = 'update flatsmeta set applied = 1 where id = $1 and user_id = $2';
  const values = [data.flat_id, data.user_id];
  const res = await pool.query(sql, values);
  return res.rows;
}
