import * as z from 'zod';
export declare const verifiableCredentialSchema: <T extends z.ZodType>(t: T) => z.ZodIntersection<z.ZodObject<{
    '@context': z.ZodArray<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
    type: z.ZodArray<z.ZodString>;
    issuer: z.ZodString;
    issuanceDate: z.ZodString;
}, z.core.$strip>, T>;
export declare const jwtVcJsonSchema: <T extends z.ZodType>(t: T) => z.ZodObject<{
    credentialSubject: z.ZodOptional<z.ZodIntersection<z.ZodObject<{
        id: z.ZodString;
    }, z.core.$strip>, T>>;
}, z.core.$strip>;
declare const jwtVcJsonHeaderSchema: z.ZodObject<{
    alg: z.ZodString;
    typ: z.ZodLiteral<"JWT">;
    kid: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const jwtVcJsonBodySchema: <T extends z.ZodType>(t: T) => z.ZodObject<{
    vc: z.ZodIntersection<z.ZodObject<{
        '@context': z.ZodArray<z.ZodString>;
        id: z.ZodOptional<z.ZodString>;
        type: z.ZodArray<z.ZodString>;
        issuer: z.ZodString;
        issuanceDate: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        credentialSubject: z.ZodOptional<z.ZodIntersection<z.ZodObject<{
            id: z.ZodString;
        }, z.core.$strip>, T>>;
    }, z.core.$strip>>;
    iss: z.ZodString;
    sub: z.ZodString;
    nbf: z.ZodOptional<z.ZodNumber>;
    exp: z.ZodOptional<z.ZodNumber>;
    jti: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type VerifiableCredential<T extends Record<string, unknown> = Record<string, unknown>> = z.infer<ReturnType<typeof verifiableCredentialSchema<z.ZodType<T>>>>;
export type JwtVcJson<T extends Record<string, unknown> = Record<string, unknown>> = z.infer<ReturnType<typeof jwtVcJsonSchema<z.ZodType<T>>>>;
export type JwtVcJsonHeader = z.infer<typeof jwtVcJsonHeaderSchema>;
export type JwtVcJsonBody<T extends Record<string, unknown> = Record<string, unknown>> = z.infer<ReturnType<typeof jwtVcJsonBodySchema<z.ZodType<T>>>>;
declare enum CredentialFormats {
    JWT_VC_JSON = "jwt_vc_json",
    JWT_VC_JSON_LD = "jwt_vc_json-ld",
    LDP_VC = "ldp_vc"
}
interface ProofTypeJwt {
    jwt: {
        proof_signing_alg_values_supported: string[];
    };
}
export interface IssuerCredentialConfiguration {
    format: CredentialFormats;
    scope?: string;
    cryptographic_binding_methods_supported?: string[];
    credential_signing_alg_values_supported?: string[];
    proof_types_supported?: ProofTypeJwt;
    display?: {
        name: string;
        locale?: string;
        logo?: {
            uri?: string;
            alt_text?: string;
        };
        description?: string;
        background_color?: string;
        background_image?: string;
        text_color?: string;
    }[];
    credential_definition: {
        type: string[];
        credentialSubject?: {
            [name: string]: {
                mandatory?: boolean;
                value_type?: string;
                display?: {
                    name?: string;
                    locale?: string;
                }[];
            };
        };
    };
    order?: string[];
}
declare const proofJwtHeaderSchema: z.ZodObject<{
    alg: z.ZodString;
    typ: z.ZodOptional<z.ZodString>;
    kid: z.ZodOptional<z.ZodString>;
    jwk: z.ZodOptional<z.ZodIntersection<z.ZodObject<{
        e: z.ZodOptional<z.ZodString>;
        n: z.ZodOptional<z.ZodString>;
        kty: z.ZodOptional<z.ZodString>;
        x: z.ZodOptional<z.ZodString>;
        y: z.ZodOptional<z.ZodString>;
        crv: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
    x5c: z.ZodOptional<z.ZodArray<z.ZodString>>;
    trust_chain: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
declare const proofJwtBodySchema: z.ZodObject<{
    iss: z.ZodOptional<z.ZodString>;
    aud: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodArray<z.ZodString>]>;
    iat: z.ZodOptional<z.ZodNumber>;
    nonce: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const proofJwtSchema: z.ZodObject<{
    header: z.ZodObject<{
        alg: z.ZodString;
        typ: z.ZodOptional<z.ZodString>;
        kid: z.ZodOptional<z.ZodString>;
        jwk: z.ZodOptional<z.ZodIntersection<z.ZodObject<{
            e: z.ZodOptional<z.ZodString>;
            n: z.ZodOptional<z.ZodString>;
            kty: z.ZodOptional<z.ZodString>;
            x: z.ZodOptional<z.ZodString>;
            y: z.ZodOptional<z.ZodString>;
            crv: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodRecord<z.ZodString, z.ZodUnknown>>>;
        x5c: z.ZodOptional<z.ZodArray<z.ZodString>>;
        trust_chain: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
    payload: z.ZodObject<{
        iss: z.ZodOptional<z.ZodString>;
        aud: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodArray<z.ZodString>]>;
        iat: z.ZodOptional<z.ZodNumber>;
        nonce: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export type ProofJwtHeader = z.infer<typeof proofJwtHeaderSchema>;
export type ProofJwtBody = z.infer<typeof proofJwtBodySchema>;
export type ProofJwt = z.infer<typeof proofJwtSchema>;
export declare function parseVerifiableCredentialBase(input: unknown): boolean;
export {};
