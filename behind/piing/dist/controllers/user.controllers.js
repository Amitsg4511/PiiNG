import {} from "fastify";
import {} from "../schemas/user.schema.js";
import { db } from "../database/db.js";
import { usersTable } from "../database/dbSchema.js";
export async function createUserHandler(request, reply) {
    const { username, password, email, age } = request.body;
    //TODO save in database and get id
    const hashedPassword = await request.bcryptHash(password);
    const result = await db
        .insert(usersTable)
        .values({
        username,
        hashedPassword,
        age,
        email,
    })
        .returning({
        insetedUserId: usersTable.userId,
        insertedUserName: usersTable.username,
    });
    console.log("Returned data", result);
    const token = await reply.jwtSign({ id: result, username: username });
    return {
        success: true,
        message: "User created successfully",
        token: token,
    };
}
//# sourceMappingURL=user.controllers.js.map