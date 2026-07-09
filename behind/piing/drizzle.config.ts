import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing in your environment.");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/database/dbSchema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: databaseUrl,
  },
});
