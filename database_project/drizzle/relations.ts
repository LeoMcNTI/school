import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
	orders: {
		products: r.many.product({
			from: r.orders.id.through(r.orderItem.orderId),
			to: r.product.id.through(r.orderItem.productId)
		}),
		customer: r.one.customer({
			from: r.orders.customerId,
			to: r.customer.id
		}),
	},
	product: {
		orders: r.many.orders(),
	},
	customer: {
		orders: r.many.orders(),
	},
}))