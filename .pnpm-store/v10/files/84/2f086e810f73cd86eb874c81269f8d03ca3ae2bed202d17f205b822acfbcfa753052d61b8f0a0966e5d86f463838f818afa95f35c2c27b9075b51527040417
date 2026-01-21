import z from 'zod';
export declare const jwkSchema: z.ZodObject<{
    e: z.ZodOptional<z.ZodString>;
    n: z.ZodOptional<z.ZodString>;
    kty: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodString>;
    y: z.ZodOptional<z.ZodString>;
    crv: z.ZodOptional<z.ZodString>;
}, z.core.$catchall<z.ZodUnknown>>;
export declare const jwkSetSchema: z.ZodObject<{
    keys: z.ZodArray<z.ZodObject<{
        e: z.ZodOptional<z.ZodString>;
        n: z.ZodOptional<z.ZodString>;
        kty: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodString>;
        y: z.ZodOptional<z.ZodString>;
        crv: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodUnknown>>>;
}, z.core.$strip>;
export type Jwk = z.infer<typeof jwkSchema>;
export type JwkSet = z.infer<typeof jwkSetSchema>;
