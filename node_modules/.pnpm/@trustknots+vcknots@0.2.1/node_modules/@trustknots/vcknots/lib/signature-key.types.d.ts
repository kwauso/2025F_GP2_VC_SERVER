import { z } from 'zod';
declare const jwk: z.ZodIntersection<z.ZodObject<{
    e: z.ZodOptional<z.ZodString>;
    n: z.ZodOptional<z.ZodString>;
    kty: z.ZodOptional<z.ZodString>;
    x: z.ZodOptional<z.ZodString>;
    y: z.ZodOptional<z.ZodString>;
    crv: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodRecord<z.ZodString, z.ZodUnknown>>;
export declare const certificateSchema: z.ZodArray<z.ZodString>;
export declare const signatureKeyPairSchema: z.ZodObject<{
    publicKey: z.ZodObject<{
        e: z.ZodOptional<z.ZodString>;
        n: z.ZodOptional<z.ZodString>;
        kty: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodString>;
        y: z.ZodOptional<z.ZodString>;
        crv: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodUnknown>>;
    privateKey: z.ZodObject<{
        e: z.ZodOptional<z.ZodString>;
        n: z.ZodOptional<z.ZodString>;
        kty: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodString>;
        y: z.ZodOptional<z.ZodString>;
        crv: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodUnknown>>;
}, z.core.$strip>;
export declare const tmpKeyMeta: z.ZodObject<{
    format: z.ZodEnum<{
        jwk: "jwk";
        pem: "pem";
    }>;
    declaredAlg: z.ZodString;
    kid: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const tmpVerifierSignatureKeyPairSchema: z.ZodObject<{
    publicKey: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodIntersection<z.ZodObject<{
        e: z.ZodOptional<z.ZodString>;
        n: z.ZodOptional<z.ZodString>;
        kty: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodString>;
        y: z.ZodOptional<z.ZodString>;
        crv: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodRecord<z.ZodString, z.ZodUnknown>>]>>;
    privateKey: z.ZodUnion<readonly [z.ZodString, z.ZodIntersection<z.ZodObject<{
        e: z.ZodOptional<z.ZodString>;
        n: z.ZodOptional<z.ZodString>;
        kty: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodString>;
        y: z.ZodOptional<z.ZodString>;
        crv: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodRecord<z.ZodString, z.ZodUnknown>>]>;
    format: z.ZodEnum<{
        jwk: "jwk";
        pem: "pem";
    }>;
    declaredAlg: z.ZodString;
    kid: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type Certificate = z.infer<typeof certificateSchema>;
export type SignatureKeyPair = z.infer<typeof signatureKeyPairSchema>;
export type JwkTmp = z.infer<typeof jwk>;
export type TmpVerifierSignatureKeyPair = z.infer<typeof tmpVerifierSignatureKeyPairSchema>;
export declare const Certificate: {
    (value?: string | string[]): string[];
    schema: z.ZodArray<z.ZodString>;
};
export {};
