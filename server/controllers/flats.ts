import type { AppContext } from '../types';
import * as flats from '../models/flats';

export async function getAll(ctx: AppContext) {
  try {
    ctx.body = await flats.getAll();
  } catch {
    ctx.status = 500;
  }
}