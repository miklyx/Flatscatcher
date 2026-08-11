import type { DefaultContext, DefaultState, ParameterizedContext } from 'koa';

export type AppContext<RequestBody = unknown, ResponseBody = unknown> = ParameterizedContext<DefaultState, DefaultContext, RequestBody, ResponseBody>;