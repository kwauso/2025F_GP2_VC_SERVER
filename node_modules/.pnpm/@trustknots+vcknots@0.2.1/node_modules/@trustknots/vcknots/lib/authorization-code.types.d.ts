import { z } from 'zod';
declare const authorizationCodeSchema: z.core.$ZodBranded<z.ZodString, "AuthorizationCode">;
export type AuthorizationCode = z.infer<typeof authorizationCodeSchema>;
export declare const AuthorizationCode: {
    (value?: string): string & z.core.$brand<"AuthorizationCode">;
    schema: z.core.$ZodBranded<z.ZodString, "AuthorizationCode">;
};
export {};
