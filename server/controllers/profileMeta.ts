import type { AppContext } from '../types';
import type { ApplyBody } from '../interfaces/ApplyBody';
import type { CoordinatesBody } from '../interfaces/CoordinatesBody';
import type { ProfileMetaUpdateBody } from '../interfaces/ProfileMetaUpdateBody';
import * as profileMeta from '../models/profileMeta';

function getQueryUserId(ctx: AppContext): string | null {
  const userId = ctx.query.user_id;
  return Array.isArray(userId) ? userId[0] ?? null : userId ?? null;
}

export async function getProfileMeta(ctx: AppContext) {
  try {
    const userId = getQueryUserId(ctx);
    if (!userId) {
      ctx.status = 400;
      return;
    }

    ctx.body = await profileMeta.getProfileMeta({ user_id: userId });
  } catch {
    ctx.status = 500;
  }
}

export async function updateProfileMeta(ctx: AppContext<ProfileMetaUpdateBody>) {
  try {
    await profileMeta.updatePreferences(ctx.request.body);
    ctx.status = 200;
  } catch {
    ctx.status = 500;
  }
}

export async function apply(ctx: AppContext<ApplyBody>) {
  try {
    await profileMeta.apply(ctx.request.body);
    ctx.status = 200;
  } catch {
    ctx.status = 500;
  }
}

export async function pushCoordinates(ctx: AppContext<CoordinatesBody>) {
  try {
    await profileMeta.pushCoordinates(ctx.request.body);
    ctx.status = 200;
  } catch {
    ctx.status = 500;
  }
}