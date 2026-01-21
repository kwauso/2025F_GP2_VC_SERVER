import { z } from 'zod';
export declare enum ProofTypes {
    JWT = "jwt"
}
export declare const jwtVpJsonHeaderSchema: z.ZodObject<{
    alg: z.ZodString;
    typ: z.ZodLiteral<"JWT">;
    kid: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const jwtVpJsonBodySchema: <T extends z.ZodType>(t: T) => z.ZodObject<{
    vp: z.ZodObject<{
        '@context': z.ZodOptional<z.ZodArray<z.ZodString>>;
        id: z.ZodOptional<z.ZodString>;
        type: z.ZodArray<z.ZodString>;
        verifiableCredential: z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodIntersection<z.ZodObject<{
            '@context': z.ZodArray<z.ZodString>;
            id: z.ZodOptional<z.ZodString>;
            type: z.ZodArray<z.ZodString>;
            issuer: z.ZodString;
            issuanceDate: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            credentialSubject: z.ZodOptional<z.ZodIntersection<z.ZodObject<{
                id: z.ZodString;
            }, z.core.$strip>, T>>;
        }, z.core.$strip>>]>>;
        holder: z.ZodOptional<z.ZodString>;
        nonce: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    iss: z.ZodOptional<z.ZodString>;
    aud: z.ZodOptional<z.ZodString>;
    nbf: z.ZodOptional<z.ZodNumber>;
    exp: z.ZodOptional<z.ZodNumber>;
    jti: z.ZodOptional<z.ZodString>;
    nonce: z.ZodString;
}, z.core.$strip>;
export declare const jwtVpJsonSchema: <T extends z.ZodType>(t: T) => z.ZodObject<{
    header: z.ZodObject<{
        alg: z.ZodString;
        typ: z.ZodLiteral<"JWT">;
        kid: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
    payload: z.ZodObject<{
        vp: z.ZodObject<{
            '@context': z.ZodOptional<z.ZodArray<z.ZodString>>;
            id: z.ZodOptional<z.ZodString>;
            type: z.ZodArray<z.ZodString>;
            verifiableCredential: z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodIntersection<z.ZodObject<{
                '@context': z.ZodArray<z.ZodString>;
                id: z.ZodOptional<z.ZodString>;
                type: z.ZodArray<z.ZodString>;
                issuer: z.ZodString;
                issuanceDate: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                credentialSubject: z.ZodOptional<z.ZodIntersection<z.ZodObject<{
                    id: z.ZodString;
                }, z.core.$strip>, T>>;
            }, z.core.$strip>>]>>;
            holder: z.ZodOptional<z.ZodString>;
            nonce: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>;
        iss: z.ZodOptional<z.ZodString>;
        aud: z.ZodOptional<z.ZodString>;
        nbf: z.ZodOptional<z.ZodNumber>;
        exp: z.ZodOptional<z.ZodNumber>;
        jti: z.ZodOptional<z.ZodString>;
        nonce: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const verifiablePresentationSchema: <T extends z.ZodType>(t: T) => z.ZodObject<{
    '@context': z.ZodOptional<z.ZodArray<z.ZodString>>;
    id: z.ZodOptional<z.ZodString>;
    type: z.ZodArray<z.ZodString>;
    verifiableCredential: z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodIntersection<z.ZodObject<{
        '@context': z.ZodArray<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        type: z.ZodArray<z.ZodString>;
        issuer: z.ZodString;
        issuanceDate: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        credentialSubject: z.ZodOptional<z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>, T>>;
    }, z.core.$strip>>]>>;
    holder: z.ZodOptional<z.ZodString>;
    nonce: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type VerifiablePresentation<T extends Record<string, unknown> = Record<string, unknown>> = z.infer<ReturnType<typeof jwtVpJsonBodySchema<z.ZodType<T>>>>;
export type JwtVpJson<T extends Record<string, unknown> = Record<string, unknown>> = z.infer<ReturnType<typeof jwtVpJsonSchema<z.ZodType<T>>>>;
