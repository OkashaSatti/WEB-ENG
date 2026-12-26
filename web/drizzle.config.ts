import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  driver: "pglite",
  schema: "./db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: "C:/Users/USER/AppData/Local/lab09-pglite-test",
  },
});