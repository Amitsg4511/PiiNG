import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  userid: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 51 }).notNull(),
  age: integer().notNull(),
  email: varchar({ length: 254 }).notNull().unique(),
  hashedpassword: varchar({ length: 255 }).notNull(),
});
