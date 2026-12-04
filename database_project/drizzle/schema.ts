import { pgTable, serial, text, integer, timestamp, foreignKey, primaryKey, unique, check } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const customer = pgTable("customer", {
	id: serial().primaryKey(),
	name: text().notNull(),
	email: text().notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
}, (table) => [
	unique("customer_email_key").on(table.email),]);

export const orderItem = pgTable("order_item", {
	id: serial().primaryKey(),
	orderId: integer("order_id").notNull().references(() => orders.id, { onDelete: "cascade" } ),
	productId: integer("product_id").notNull().references(() => product.id, { onDelete: "restrict" } ),
	quantity: integer().notNull(),
	unitPrice: integer("unit_price").notNull(),
}, (table) => [
	unique("order_item_order_id_product_id_key").on(table.orderId, table.productId),check("order_item_quantity_check", sql`(quantity > 0)`),check("order_item_unit_price_check", sql`(unit_price >= 0)`),]);

export const orders = pgTable("orders", {
	id: serial().primaryKey(),
	customerId: integer("customer_id").notNull().references(() => customer.id),
	createdAt: timestamp("created_at", { withTimezone: true }).default(sql`now()`).notNull(),
});

export const product = pgTable("product", {
	id: serial().primaryKey(),
	name: text().notNull(),
	price: integer().notNull(),
	stock: integer().default(0).notNull(),
}, (table) => [
	unique("product_name_key").on(table.name),check("product_price_check", sql`(price >= 0)`),check("product_stock_check", sql`(stock >= 0)`),]);
