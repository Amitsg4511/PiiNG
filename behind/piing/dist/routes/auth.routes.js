import { createUserHandler } from "../controllers/user.controllers.js";
import {} from "@fastify/type-provider-typebox";
import { createUserSchema } from "../schemas/user.schema.js";
export async function userRoutes(fastify) {
    const server = fastify.withTypeProvider();
    server.post("/register", { schema: { body: createUserSchema } }, createUserHandler);
    fastify.post("/login", async (req, res) => {
        return { message: "User login" };
    });
}
//# sourceMappingURL=auth.routes.js.map