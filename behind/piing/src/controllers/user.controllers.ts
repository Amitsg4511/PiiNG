import { type FastifyRequest, type FastifyReply } from "fastify";
import {
  type CreateUserType,
  type SignInUserType,
} from "../schemas/user.schema.js";
import { db } from "../database/db.js";
import { usersTable } from "../database/dbSchema.js";
import { eq } from "drizzle-orm";

export async function createUserHandler(
  request: FastifyRequest<{ Body: CreateUserType }>,
  reply: FastifyReply,
) {
  const { username, password, email, age } = request.body;
  //TODO save in database and get id
  const hashedPassword = await request.bcryptHash(password);
  const result = await db
    .insert(usersTable)
    .values({
      username: username,
      hashedpassword: hashedPassword,
      age,
      email,
    })
    .returning({
      insetedUserId: usersTable.userid,
      insertedUserName: usersTable.username,
    });
  console.log("Returned data", result);
  const token = await reply.jwtSign(
    { id: result, username: username },
    { expiresIn: "1d" },
  );
  return {
    success: true,
    message: "User created successfully",
    token: token,
  };
}

export async function signInHandler(
  request: FastifyRequest<{ Body: SignInUserType }>,
  reply: FastifyReply,
) {
  const { email, password } = request.body;
  const result = await db
    .select({
      userId: usersTable.userid,
      userName: usersTable.username,
      hashedPassword: usersTable.hashedpassword,
    })
    .from(usersTable)
    .where(eq(usersTable.email, email));
  const userData = result[0];
  if (userData) {
    const isUsrVerified = await request.bcryptCompare(
      password,
      userData.hashedPassword,
    );
    if (isUsrVerified) {
      const token = await reply.jwtSign({
        userId: userData.userId,
        userName: userData.userName,
      });
      return { message: `Welcome ${userData.userName}`, token };
    } else {
      return { message: "Incorrect Password" };
    }
  } else {
    reply.statusCode = 404;
    return { error: "User Not Found" };
  }
}

export async function getUserHandler(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  // const { userId } = request.user;
  const result = await db
    .select({
      userId: usersTable.userid,
      userName: usersTable.username,
      // hashedPassword: usersTable.hashedpassword,
    })
    .from(usersTable);
  // .where(eq(usersTable.userid, userId));
  const userData = result[0];
  if (userData) {
    return {
      // userId: userData.userId,
      // userName: userData.userName,
      message: `Here are the users`,
      data: result,
    };
  } else {
    reply.statusCode = 404;
    return { error: "User Not Found" };
  }
}
