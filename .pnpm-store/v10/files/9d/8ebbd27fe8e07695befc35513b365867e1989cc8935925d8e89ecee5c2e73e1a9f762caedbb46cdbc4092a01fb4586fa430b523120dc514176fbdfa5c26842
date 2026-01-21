import { z } from 'zod';
export declare const jwtVcIssuerResponseSchema: z.ZodObject<{
    issuer: z.ZodString;
    jwks_uri: z.ZodOptional<z.ZodString>;
    jwks: z.ZodOptional<z.ZodObject<{
        keys: z.ZodArray<z.ZodObject<{
            e: z.ZodOptional<z.ZodString>;
            n: z.ZodOptional<z.ZodString>;
            kty: z.ZodOptional<z.ZodString>;
            x: z.ZodOptional<z.ZodString>;
            y: z.ZodOptional<z.ZodString>;
            crv: z.ZodOptional<z.ZodString>;
        }, z.core.$catchall<z.ZodUnknown>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type JwtVcIssuerResponse = z.infer<typeof jwtVcIssuerResponseSchema>;
