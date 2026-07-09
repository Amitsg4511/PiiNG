import { Type, type Static } from "typebox";
export declare const createUserSchema: Type.TObject<{
    username: Type.TString;
    age: Type.TNumber;
    email: Type.TString;
    password: Type.TString;
}>;
export type CreateUserType = Static<typeof createUserSchema>;
//# sourceMappingURL=user.schema.d.ts.map