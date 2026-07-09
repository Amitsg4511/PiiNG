import type { FastifyInstance } from "fastify";
import {
  createUserHandler,
  signInHandler,
  getUserHandler,
} from "../controllers/user.controllers.js";
import { type TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { createUserSchema, signUserSchema } from "../schemas/user.schema.js";

export async function userRoutes(fastify: FastifyInstance) {
  const server = fastify.withTypeProvider<TypeBoxTypeProvider>();
  server.post(
    "/register",
    { schema: { body: createUserSchema } },
    createUserHandler,
  );
  server.post("/login", { schema: { body: signUserSchema } }, signInHandler);
  server.get("/", getUserHandler);
}
