import dotenv from 'dotenv';
import { resolve } from 'node:path';
import Koa from 'koa';
import bodyParser from 'koa-bodyparser';
import router from './router';

dotenv.config({ path: resolve(process.cwd(), '../.env') });

const app = new Koa();

app.use(bodyParser());
app.use(router.routes());

const port = Number(process.env.SERVER_PORT ?? 3003);
const host = process.env.SERVER_HOST;

app.listen(port, host, () => {
  console.log(`Server listening on port ${port}`);
});