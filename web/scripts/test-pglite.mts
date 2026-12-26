import { PGlite } from "@electric-sql/pglite";

const client = new PGlite();

try {
  await client.waitReady;
  console.log("SUCCESS: PGlite initialized.");

  const result = await client.query("SELECT version();");
  console.log(result.rows);
} catch (error) {
  console.error("PGlite test failed:");
  console.error(error);
} finally {
  await client.close();
}