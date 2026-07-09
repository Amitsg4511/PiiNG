import { type FastifyRequest, type FastifyReply } from "fastify";
import { type CreateUserType } from "../schemas/user.schema.js";
export declare function createUserHandler(request: FastifyRequest<{
    Body: CreateUserType;
}>, reply: FastifyReply): Promise<{
    success: boolean;
    message: string;
    token: string;
}>;
//# sourceMappingURL=user.controllers.d.ts.map