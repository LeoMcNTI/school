import { pgTable, integer, text, primaryKey } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const user = pgTable("user", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: text().notNull(),
	age: integer().default(18).notNull(),
});
