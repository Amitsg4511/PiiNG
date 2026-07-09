import { Type, type Static } from "typebox";

export const createUserSchema = Type.Object({
  username: Type.String({ minLength: 3, maxLength: 100 }),
  age: Type.Number({ minimum: 14, maximum: 151 }),
  email: Type.String({ format: "email", maxLength: 254 }),
  password: Type.String({ minLength: 6, maxLength: 21 }),
});

export const signUserSchema = Type.Object({
  email: Type.String({ format: "email", maxLength: 254 }),
  password: Type.String({ minLength: 6, maxLength: 21 }),
});
export type CreateUserType = Static<typeof createUserSchema>;
export type SignInUserType = Static<typeof signUserSchema>;
