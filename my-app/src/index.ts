import { Hono } from 'hono'
import { drizzle } from "drizzle-orm/node-postgres";
import { user } from "@drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

const app = new Hono()

app.get('/', async(c) => {
  const result = await db.select().from(user).execute();
  return c.json(result);
})

export default app
