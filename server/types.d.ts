declare module 'dotenv' {
  export interface DotenvConfigOptions {
    path?: string;
  }

  export function config(options?: DotenvConfigOptions): { parsed?: Record<string, string> };
}

declare module 'node:path' {
  export function resolve(...segments: string[]): string;
}

declare const process: {
  cwd(): string;
  env: Record<string, string | undefined>;
};

declare module 'koa' {
  export interface DefaultState {}

  export interface DefaultContext {
    query: Record<string, string | string[] | undefined>;
    request: {
      body: unknown;
    };
    body?: unknown;
    status?: number;
  }

  export type ParameterizedContext<StateT = DefaultState, ContextT = DefaultContext, RequestBody = unknown, ResponseBody = unknown> =
    ContextT &
    DefaultContext & {
    state: StateT;
    request: {
      body: RequestBody;
    };
    body: ResponseBody;
    status: number;
  };

  export type Next = () => Promise<unknown>;

  export type Middleware<StateT = DefaultState, ContextT = DefaultContext> = (
    ctx: ParameterizedContext<StateT, ContextT>,
    next: Next
  ) => Promise<unknown> | unknown;

  export default class Koa<StateT = DefaultState, ContextT = DefaultContext> {
    use(middleware: Middleware<StateT, ContextT>): this;
    listen(port: string | number, hostname?: string, callback?: () => void): unknown;
  }
}

declare module 'koa-bodyparser' {
  import type { Middleware } from 'koa';

  export default function bodyParser(): Middleware;
}

declare module 'pg' {
  export interface PoolConfig {
    user?: string;
    host?: string;
    database?: string;
    password?: string;
    port?: number | string;
  }

  export interface QueryResultRow {
    [column: string]: unknown;
  }

  export interface QueryResult<Row extends QueryResultRow = QueryResultRow> {
    rows: Row[];
  }

  export class Pool {
    constructor(config?: PoolConfig);
    query<Row extends QueryResultRow = QueryResultRow>(text: string, values?: readonly unknown[]): Promise<QueryResult<Row>>;
  }
}