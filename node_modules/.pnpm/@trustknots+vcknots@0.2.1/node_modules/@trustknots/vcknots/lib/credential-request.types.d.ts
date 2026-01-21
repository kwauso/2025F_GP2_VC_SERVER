import { z } from 'zod';
export declare enum CredentialFormats {
    JWT_VC_JSON = "jwt_vc_json",
    JWT_VC_JSON_LD = "jwt_vc_json-ld",
    LDP_VC = "ldp_vc"
}
export declare enum ProofTypes {
    JWT = "jwt",
    LDP_VP = "ldp_vp"
}
declare const credentialRequestSchema: z.ZodIntersection<z.ZodIntersection<z.ZodIntersection<z.ZodObject<{
    credential_identifier: z.ZodOptional<z.ZodString>;
    format: z.ZodOptional<z.ZodEnum<typeof CredentialFormats>>;
    proof: z.ZodOptional<z.ZodObject<{
        proof_type: z.ZodEnum<typeof ProofTypes>;
    }, z.core.$strip>>;
    credential_response_encryption: z.ZodOptional<z.ZodObject<{
        jwk: z.ZodString;
        alg: z.ZodString;
        enc: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    credential_definition: z.ZodObject<{
        type: z.ZodArray<z.ZodString>;
        credentialSubject: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    }, z.core.$strip>;
}, z.core.$strip>>, z.ZodObject<{
    proof: z.ZodOptional<z.ZodObject<{
        jwt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>>, z.ZodObject<{
    proof: z.ZodOptional<z.ZodObject<{
        ldp_vp: z.ZodOptional<z.ZodObject<{
            holder: z.ZodOptional<z.ZodString>;
            proof: z.ZodObject<{
                domain: z.ZodString;
                challenge: z.ZodString;
            }, z.core.$strip>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>>;
export type CredentialRequest = z.infer<typeof credentialRequestSchema>;
export declare const CredentialRequest: (value?: {
    credential_identifier?: string;
    format?: CredentialFormats;
    proof?: {
        proof_type: ProofTypes;
        jwt?: string;
        ldp_vp?: {
            holder?: string;
            proof: {
                domain: string;
                challenge: string;
            };
        };
    };
    credential_response_encryption?: {
        jwk: string;
        alg: string;
        enc: string;
    };
}) => {
    credential_identifier?: string | undefined;
    format?: CredentialFormats | undefined;
    proof?: {
        proof_type: ProofTypes;
    } | undefined;
    credential_response_encryption?: {
        jwk: string;
        alg: string;
        enc: string;
    } | undefined;
} & {
    credential_definition: {
        type: string[];
        credentialSubject?: Record<string, string> | undefined;
    };
} & {
    proof?: {
        jwt?: string | undefined;
    } | undefined;
} & {
    proof?: {
        ldp_vp?: {
            proof: {
                domain: string;
                challenge: string;
            };
            holder?: string | undefined;
        } | undefined;
    } | undefined;
};
export {};
