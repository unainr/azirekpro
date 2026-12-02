import { Hono } from "hono";

import { getDb } from "../db";
import { requireUser } from "../middleware/auth";

import { zValidator } from "@hono/zod-validator";
import z from "zod";
import { todos } from "../db/schema";

const schema = z.object({
	title: z.string(),
	
});

const app = new Hono<{ Bindings: CloudflareBindings }>()

	.use(requireUser)

	.post("/", zValidator("json", schema), async (c) => {
		const db = getDb(c.env.DATABASE_URL);
		const userId = c.get("userId");
		const { title } = c.req.valid("json");
		const [todo] = await db
			.insert(todos)
			.values({
				userId,
				title: title,
			
			})
			.returning();
		return c.json(todo, 201);
	});

export default app;
