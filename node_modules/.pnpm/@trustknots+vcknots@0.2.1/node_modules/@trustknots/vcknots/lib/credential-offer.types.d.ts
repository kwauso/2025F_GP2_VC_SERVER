import { z } from 'zod';
declare const txCodeSchema: z.ZodOptional<z.ZodObject<{
    input_mode: z.ZodOptional<z.ZodEnum<{
        numeric: "numeric";
        text: "text";
    }>>;
    length: z.ZodOptional<z.ZodNumber>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
declare const preAuthorizedCodeGrantSchema: z.ZodOptional<z.ZodObject<{
    'pre-authorized_code': z.ZodString;
    tx_code: z.ZodOptional<z.ZodObject<{
        input_mode: z.ZodOptional<z.ZodEnum<{
            numeric: "numeric";
            text: "text";
        }>>;
        length: z.ZodOptional<z.ZodNumber>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>>;
declare const authorizationCodeGrantSchema: z.ZodOptional<z.ZodObject<{
    issuer_state: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
declare const grantsSchema: z.ZodOptional<z.ZodObject<{
    authorization_code: z.ZodOptional<z.ZodObject<{
        issuer_state: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    'urn:ietf:params:oauth:grant-type:pre-authorized_code': z.ZodOptional<z.ZodObject<{
        'pre-authorized_code': z.ZodString;
        tx_code: z.ZodOptional<z.ZodObject<{
            input_mode: z.ZodOptional<z.ZodEnum<{
                numeric: "numeric";
                text: "text";
            }>>;
            length: z.ZodOptional<z.ZodNumber>;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>>;
export declare const credentialOfferSchema: z.ZodObject<{
    credential_issuer: z.core.$ZodBranded<z.ZodString, "CredentialIssuer">;
    grants: z.ZodOptional<z.ZodObject<{
        authorization_code: z.ZodOptional<z.ZodObject<{
            issuer_state: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        'urn:ietf:params:oauth:grant-type:pre-authorized_code': z.ZodOptional<z.ZodObject<{
            'pre-authorized_code': z.ZodString;
            tx_code: z.ZodOptional<z.ZodObject<{
                input_mode: z.ZodOptional<z.ZodEnum<{
                    numeric: "numeric";
                    text: "text";
                }>>;
                length: z.ZodOptional<z.ZodNumber>;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    credential_configuration_ids: z.ZodOptional<z.ZodArray<z.core.$ZodBranded<z.ZodString, "CredentialConfigurationId">>>;
}, z.core.$strip>;
export type CredentialOffer = z.infer<typeof credentialOfferSchema>;
export type Grants = z.infer<typeof grantsSchema>;
export type PreAuthorizedCodeGrant = z.infer<typeof preAuthorizedCodeGrantSchema>;
export type AuthorizationCodeGrant = z.infer<typeof authorizationCodeGrantSchema>;
export type TxCode = z.infer<typeof txCodeSchema>;
export declare const CredentialOffer: {
    (value?: {
        credential_issuer?: string;
        grants?: unknown;
        credential_configuration_ids?: string[];
    }): {
        credential_issuer: string & z.core.$brand<"CredentialIssuer">;
        grants?: {
            authorization_code?: {
                issuer_state?: string | undefined;
            } | undefined;
            'urn:ietf:params:oauth:grant-type:pre-authorized_code'?: {
                'pre-authorized_code': string;
                tx_code?: {
                    input_mode?: "numeric" | "text" | undefined;
                    length?: number | undefined;
                    description?: string | undefined;
                } | undefined;
            } | undefined;
        } | undefined;
        credential_configuration_ids?: (string & z.core.$brand<"CredentialConfigurationId">)[] | undefined;
    };
    schema: z.ZodObject<{
        credential_issuer: z.core.$ZodBranded<z.ZodString, "CredentialIssuer">;
        grants: z.ZodOptional<z.ZodObject<{
            authorization_code: z.ZodOptional<z.ZodObject<{
                issuer_state: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            'urn:ietf:params:oauth:grant-type:pre-authorized_code': z.ZodOptional<z.ZodObject<{
                'pre-authorized_code': z.ZodString;
                tx_code: z.ZodOptional<z.ZodObject<{
                    input_mode: z.ZodOptional<z.ZodEnum<{
                        numeric: "numeric";
                        text: "text";
                    }>>;
                    length: z.ZodOptional<z.ZodNumber>;
                    description: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        credential_configuration_ids: z.ZodOptional<z.ZodArray<z.core.$ZodBranded<z.ZodString, "CredentialConfigurationId">>>;
    }, z.core.$strip>;
};
export declare const TxCode: {
    (value?: {
        input_mode?: string;
        length?: string | number;
        description?: string;
    }): {
        input_mode?: "numeric" | "text" | undefined;
        length?: number | undefined;
        description?: string | undefined;
    } | undefined;
    schema: z.ZodOptional<z.ZodObject<{
        input_mode: z.ZodOptional<z.ZodEnum<{
            numeric: "numeric";
            text: "text";
        }>>;
        length: z.ZodOptional<z.ZodNumber>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
};
export {};
