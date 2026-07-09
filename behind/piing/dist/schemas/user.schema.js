import { Type } from "typebox";
export const createUserSchema = Type.Object({
    username: Type.String({ minLength: 3, maxLength: 100 }),
    age: Type.Number({ minimum: 14, maximum: 151 }),
    email: Type.String({ format: "email", maxLength: 254 }),
    password: Type.String({ minLength: 6, maxLength: 21 }),
});
//# sourceMappingURL=user.schema.js.map