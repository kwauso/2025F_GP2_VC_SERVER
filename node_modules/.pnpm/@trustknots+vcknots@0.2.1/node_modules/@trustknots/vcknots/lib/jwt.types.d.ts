import { z } from 'zod';
export declare const JwtHeaderSchema: z.ZodObject<{
    alg: z.ZodString;
    typ: z.ZodOptional<z.ZodString>;
    kid: z.ZodOptional<z.ZodString>;
    jwk: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
    x5c: z.ZodOptional<z.ZodArray<z.ZodString>>;
    x5u: z.ZodOptional<z.ZodString>;
    jku: z.ZodOptional<z.ZodString>;
    x5t: z.ZodOptional<z.ZodString>;
    crit: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const JwtPayloadSchema: z.ZodObject<{
    iss: z.ZodOptional<z.ZodString>;
    sub: z.ZodOptional<z.ZodString>;
    aud: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>>;
    exp: z.ZodOptional<z.ZodNumber>;
    nbf: z.ZodOptional<z.ZodNumber>;
    iat: z.ZodOptional<z.ZodNumber>;
    jti: z.ZodOptional<z.ZodString>;
}, z.core.$catchall<z.ZodUnknown>>;
export declare const JwtContentSchema: z.ZodObject<{
    header: z.ZodObject<{
        alg: z.ZodString;
        typ: z.ZodOptional<z.ZodString>;
        kid: z.ZodOptional<z.ZodString>;
        jwk: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodAny>>;
        x5c: z.ZodOptional<z.ZodArray<z.ZodString>>;
        x5u: z.ZodOptional<z.ZodString>;
        jku: z.ZodOptional<z.ZodString>;
        x5t: z.ZodOptional<z.ZodString>;
        crit: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
    payload: z.ZodObject<{
        iss: z.ZodOptional<z.ZodString>;
        sub: z.ZodOptional<z.ZodString>;
        aud: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>>;
        exp: z.ZodOptional<z.ZodNumber>;
        nbf: z.ZodOptional<z.ZodNumber>;
        iat: z.ZodOptional<z.ZodNumber>;
        jti: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodUnknown>>;
}, z.core.$strip>;
export type JwtPayload = z.infer<typeof JwtPayloadSchema>;
export type JwtContent = z.infer<typeof JwtContentSchema>;
