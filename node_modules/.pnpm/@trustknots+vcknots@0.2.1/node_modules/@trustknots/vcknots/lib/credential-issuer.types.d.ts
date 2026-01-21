import { z } from 'zod';
/**
 * Zod schema for LogoDetails.
 * Details for a logo image.
 */
declare const logoDetailsSchema: z.ZodObject<{
    uri: z.ZodString;
    alt_text: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Zod schema for ClaimDisplay.
 * Display properties for a specific Claim.
 */
declare const claimDisplaySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    locale: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Zod schema for IssuerDisplay.
 * Display properties for an Issuer.
 */
declare const issuerDisplaySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    locale: z.ZodOptional<z.ZodString>;
    logo: z.ZodOptional<z.ZodObject<{
        uri: z.ZodString;
        alt_text: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    description: z.ZodOptional<z.ZodString>;
    background_color: z.ZodOptional<z.ZodString>;
    background_image: z.ZodOptional<z.ZodString>;
    text_color: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Zod schema for CredentialDisplay.
 * Display properties for a Credential.
 */
declare const credentialDisplaySchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    locale: z.ZodOptional<z.ZodString>;
    logo: z.ZodOptional<z.ZodObject<{
        uri: z.ZodString;
        alt_text: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    description: z.ZodOptional<z.ZodString>;
    background_color: z.ZodOptional<z.ZodString>;
    background_image: z.ZodOptional<z.ZodString>;
    text_color: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodString>;
    subtitle: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Zod schema for ClaimDetails.
 * Details about a specific claim within the credentialSubject.
 */
declare const claimDetailsSchema: z.ZodObject<{
    mandatory: z.ZodOptional<z.ZodBoolean>;
    value_type: z.ZodOptional<z.ZodString>;
    display: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        locale: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Zod schema for CredentialDefinition.
 * Defines the type and claims of a credential.
 */
declare const credentialDefinitionSchema: z.ZodObject<{
    type: z.ZodArray<z.ZodString>;
    credentialSubject: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        mandatory: z.ZodOptional<z.ZodBoolean>;
        value_type: z.ZodOptional<z.ZodString>;
        display: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            locale: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
/**
 * Zod schema for ProofTypeSupported.
 * Defines the supported proof types and their associated signing algorithms.
 */
declare const proofTypeSupportedSchema: z.ZodObject<{
    proof_signing_alg_values_supported: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
/**
 * Zod schema for CredentialConfigurationSupported.
 * Describes a supported credential configuration by the Issuer.
 * This is part of `credential_configurations_supported` in `CredentialIssuerMetadata`.
 */
declare const credentialConfigurationSchema: z.ZodObject<{
    format: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
    scope: z.ZodOptional<z.ZodString>;
    cryptographic_binding_methods_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
    cryptographic_suites_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
    credential_definition: z.ZodObject<{
        type: z.ZodArray<z.ZodString>;
        credentialSubject: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            mandatory: z.ZodOptional<z.ZodBoolean>;
            value_type: z.ZodOptional<z.ZodString>;
            display: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodOptional<z.ZodString>;
                locale: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
    }, z.core.$strip>;
    proof_types_supported: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
        proof_signing_alg_values_supported: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>>;
    credential_signing_alg_values_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
    display: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        locale: z.ZodOptional<z.ZodString>;
        logo: z.ZodOptional<z.ZodObject<{
            uri: z.ZodString;
            alt_text: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        description: z.ZodOptional<z.ZodString>;
        background_color: z.ZodOptional<z.ZodString>;
        background_image: z.ZodOptional<z.ZodString>;
        text_color: z.ZodOptional<z.ZodString>;
        title: z.ZodOptional<z.ZodString>;
        subtitle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    order: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
declare const credentialIssuerSchema: z.core.$ZodBranded<z.ZodString, "CredentialIssuer">;
declare const credentialConfigurationIdSchema: z.core.$ZodBranded<z.ZodString, "CredentialConfigurationId">;
/**
 * Zod schema for CredentialIssuerMetadata.
 * Represents the metadata of a Credential Issuer.
 * This is typically published at a well-known URI (`/.well-known/openid-credential-issuer`).
 * Based on OpenID for Verifiable Credential Issuance specification.
 */
declare const credentialIssuerMetadataSchema: z.ZodObject<{
    credential_issuer: z.core.$ZodBranded<z.ZodString, "CredentialIssuer">;
    authorization_servers: z.ZodOptional<z.ZodArray<z.ZodString>>;
    credential_endpoint: z.ZodString;
    batch_credential_endpoint: z.ZodOptional<z.ZodString>;
    deferred_credential_endpoint: z.ZodOptional<z.ZodString>;
    credential_response_encryption_alg_values_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
    credential_response_encryption_enc_values_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
    require_credential_response_encryption: z.ZodOptional<z.ZodBoolean>;
    credential_configurations_supported: z.ZodRecord<z.ZodString, z.ZodObject<{
        format: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
        scope: z.ZodOptional<z.ZodString>;
        cryptographic_binding_methods_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
        cryptographic_suites_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
        credential_definition: z.ZodObject<{
            type: z.ZodArray<z.ZodString>;
            credentialSubject: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
                mandatory: z.ZodOptional<z.ZodBoolean>;
                value_type: z.ZodOptional<z.ZodString>;
                display: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    name: z.ZodOptional<z.ZodString>;
                    locale: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>>;
            }, z.core.$strip>>>;
        }, z.core.$strip>;
        proof_types_supported: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodObject<{
            proof_signing_alg_values_supported: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>>;
        credential_signing_alg_values_supported: z.ZodOptional<z.ZodArray<z.ZodString>>;
        display: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodOptional<z.ZodString>;
            locale: z.ZodOptional<z.ZodString>;
            logo: z.ZodOptional<z.ZodObject<{
                uri: z.ZodString;
                alt_text: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            description: z.ZodOptional<z.ZodString>;
            background_color: z.ZodOptional<z.ZodString>;
            background_image: z.ZodOptional<z.ZodString>;
            text_color: z.ZodOptional<z.ZodString>;
            title: z.ZodOptional<z.ZodString>;
            subtitle: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        order: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    credential_manifest_uri: z.ZodOptional<z.ZodString>;
    display: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodOptional<z.ZodString>;
        locale: z.ZodOptional<z.ZodString>;
        logo: z.ZodOptional<z.ZodObject<{
            uri: z.ZodString;
            alt_text: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        description: z.ZodOptional<z.ZodString>;
        background_color: z.ZodOptional<z.ZodString>;
        background_image: z.ZodOptional<z.ZodString>;
        text_color: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
export type CredentialConfigurationId = z.infer<typeof credentialConfigurationIdSchema>;
export type CredentialIssuer = z.infer<typeof credentialIssuerSchema>;
export type CredentialIssuerMetadata = z.infer<typeof credentialIssuerMetadataSchema>;
export type CredentialConfiguration = z.infer<typeof credentialConfigurationSchema>;
export type CredentialDefinition = z.infer<typeof credentialDefinitionSchema>;
export type ClaimDetails = z.infer<typeof claimDetailsSchema>;
export type IssuerDisplay = z.infer<typeof issuerDisplaySchema>;
export type CredentialDisplay = z.infer<typeof credentialDisplaySchema>;
export type ClaimDisplay = z.infer<typeof claimDisplaySchema>;
export type LogoDetails = z.infer<typeof logoDetailsSchema>;
export type ProofTypeSupported = z.infer<typeof proofTypeSupportedSchema>;
export declare const CredentialIssuer: {
    (value?: string): string & z.core.$brand<"CredentialIssuer">;
    schema: z.core.$ZodBranded<z.ZodString, "CredentialIssuer">;
};
export declare const CredentialConfigurationId: {
    (value?: string): string & z.core.$brand<"CredentialConfigurationId">;
    schema: z.core.$ZodBranded<z.ZodString, "CredentialConfigurationId">;
};
export declare const CredentialIssuerMetadata: (value?: {
    credential_issuer?: string;
    authorization_servers?: string[];
    credential_endpoint?: string;
    batch_credential_endpoint?: string;
    deferred_credential_endpoint?: string;
    credential_response_encryption_alg_values_supported?: string[];
    credential_response_encryption_enc_values_supported?: string[];
    require_credential_response_encryption?: boolean;
    credential_configurations_supported?: {
        [key: string]: {
            format?: string | string[];
            scope?: string;
            cryptographic_binding_methods_supported?: string[];
            cryptographic_suites_supported?: string[];
            credential_definition?: {
                type?: string[];
                credentialSubject?: {
                    [key: string]: {
                        mandatory?: boolean;
                        value_type?: string;
                        display?: {
                            name?: string;
                            locale?: string;
                        }[];
                    };
                };
            };
            proof_types_supported?: {
                [key: string]: {
                    proof_signing_alg_values_supported: string[];
                };
            };
            credential_signing_alg_values_supported?: string[];
            display?: {
                name?: string;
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
            order?: string[];
        };
    };
    credential_manifest_uri?: string;
    display?: {
        name?: string;
        locale?: string;
        logo?: {
            uri?: string;
            alt_text?: string;
        };
        description?: string;
        background_color?: string;
        text_color?: string;
    }[];
}) => {
    credential_issuer: string & z.core.$brand<"CredentialIssuer">;
    credential_endpoint: string;
    credential_configurations_supported: Record<string, {
        format: string | string[];
        credential_definition: {
            type: string[];
            credentialSubject?: Record<string, {
                mandatory?: boolean | undefined;
                value_type?: string | undefined;
                display?: {
                    name?: string | undefined;
                    locale?: string | undefined;
                }[] | undefined;
            }> | undefined;
        };
        scope?: string | undefined;
        cryptographic_binding_methods_supported?: string[] | undefined;
        cryptographic_suites_supported?: string[] | undefined;
        proof_types_supported?: Record<string, {
            proof_signing_alg_values_supported: string[];
        }> | undefined;
        credential_signing_alg_values_supported?: string[] | undefined;
        display?: {
            name?: string | undefined;
            locale?: string | undefined;
            logo?: {
                uri: string;
                alt_text?: string | undefined;
            } | undefined;
            description?: string | undefined;
            background_color?: string | undefined;
            background_image?: string | undefined;
            text_color?: string | undefined;
            title?: string | undefined;
            subtitle?: string | undefined;
        }[] | undefined;
        order?: string[] | undefined;
    }>;
    authorization_servers?: string[] | undefined;
    batch_credential_endpoint?: string | undefined;
    deferred_credential_endpoint?: string | undefined;
    credential_response_encryption_alg_values_supported?: string[] | undefined;
    credential_response_encryption_enc_values_supported?: string[] | undefined;
    require_credential_response_encryption?: boolean | undefined;
    credential_manifest_uri?: string | undefined;
    display?: {
        name?: string | undefined;
        locale?: string | undefined;
        logo?: {
            uri: string;
            alt_text?: string | undefined;
        } | undefined;
        description?: string | undefined;
        background_color?: string | undefined;
        background_image?: string | undefined;
        text_color?: string | undefined;
    }[] | undefined;
};
export {};
