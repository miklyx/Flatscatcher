import type { AppContext } from '../types';
import type { ProfileUpdateBody } from '../interfaces/ProfileUpdateBody';
import * as profile from '../models/profile';

function getQueryUserId(ctx: AppContext): string | null {
  const userId = ctx.query.user_id;
  return Array.isArray(userId) ? userId[0] ?? null : userId ?? null;
}

export async function getProfile(ctx: AppContext) {
  try {
    const userId = getQueryUserId(ctx);
    if (!userId) {
      ctx.status = 400;
      return;
    }

    ctx.body = await profile.getProfile({ user_id: userId });
  } catch {
    ctx.status = 500;
  }
}

export async function updateProfile(ctx: AppContext<ProfileUpdateBody>) {
  try {
    const body = ctx.request.body as ProfileUpdateBody;
    await profile.updateProfile(body);
    ctx.status = 200;
  } catch {
    ctx.status = 500;
  }
}