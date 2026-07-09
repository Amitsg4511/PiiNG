import Fastify from "fastify";
import { userRoutes } from "./routes/auth.routes.js";
import fastifyJwt from "@fastify/jwt";
import { db } from "./database/db.js";
import { usersTable } from "./database/dbSchema.js";
import { fastifyBcrypt } from "fastify-bcrypt";
import cors from "@fastify/cors";

const app = Fastify({
  logger: true,
});

//Register router and plugins
await app.register(cors, {
  origin: true, // Allow all origins (development)
});
app.register(userRoutes, { prefix: "/api/v1/users" });
app.register(fastifyJwt, { secret: "mysupersecretkey" });
app.register(fastifyBcrypt, { saltWorkFactor: 12 });
// Define global error handler
app.setErrorHandler((error, request, reply) => {
  // const message =
  //   error instanceof Error ? error.message : "Internal Server Error";
  console.error(error);
  reply.status(500).send({
    message: error instanceof Error ? error.message : "Internal Server Error",
  });
});

app.get("/test", async () => {
  return await db.select().from(usersTable);
});

export { app };
