import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import * as schema from "./schema";

export const client = new PGlite(
  "C:/Users/USER/AppData/Local/lab09-pglite-test"
);

export const db = drizzle(client, { schema });