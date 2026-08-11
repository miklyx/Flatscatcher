import type { AppContext } from '../types';
import type { LoginMetaBody } from '../interfaces/LoginMetaBody';
import type { LogoutMetaBody } from '../interfaces/LogoutMetaBody';
import * as flatsMeta from '../models/flatsMeta';

function getQueryUserId(ctx: AppContext): string | null {
  const userId = ctx.query.user_id;
  return Array.isArray(userId) ? userId[0] ?? null : userId ?? null;
}

export async function getStats(ctx: AppContext) {
  try {
    const userId = getQueryUserId(ctx);
    if (!userId) {
      ctx.status = 400;
      return;
    }

    ctx.body = await flatsMeta.getStats({ user_id: userId });
  } catch {
    ctx.status = 500;
  }
}

export async function updateLoginMeta(ctx: AppContext<LoginMetaBody>) {
  try {
    const body = ctx.request.body as LoginMetaBody;
    ctx.body = await flatsMeta.updateLoginMeta(body);
  } catch {
    ctx.status = 500;
  }
}

export async function updateLogoutMeta(ctx: AppContext<LogoutMetaBody>) {
  try {
    const body = ctx.request.body as LogoutMetaBody;
    ctx.body = await flatsMeta.updateLogoutMeta(body);
  } catch {
    ctx.status = 500;
  }
}