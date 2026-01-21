import { z } from 'zod';
export declare const verifierMetadataSchema: z.ZodObject<{
    redirect_uris: z.ZodOptional<z.ZodArray<z.ZodString>>;
    token_endpoint_auth_method: z.ZodOptional<z.ZodEnum<{
        none: "none";
        client_secret_post: "client_secret_post";
        client_secret_basic: "client_secret_basic";
    }>>;
    grant_types: z.ZodOptional<z.ZodEnum<{
        authorization_code: "authorization_code";
        implicit: "implicit";
        password: "password";
        client_credentials: "client_credentials";
        refresh_token: "refresh_token";
        "urn:ietf:params:oauth:grant-type:jwt-bearer": "urn:ietf:params:oauth:grant-type:jwt-bearer";
        "urn:ietf:params:oauth:grant-type:saml2-bearer": "urn:ietf:params:oauth:grant-type:saml2-bearer";
    }>>;
    client_name: z.ZodOptional<z.ZodString>;
    client_uri: z.ZodOptional<z.ZodString>;
    logo_uri: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodString>;
    contacts: z.ZodOptional<z.ZodArray<z.ZodString>>;
    tos_uri: z.ZodOptional<z.ZodString>;
    policy_uri: z.ZodOptional<z.ZodString>;
    jwks_uri: z.ZodOptional<z.ZodString>;
    jwks: z.ZodOptional<z.ZodObject<{
        keys: z.ZodArray<z.ZodOptional<z.ZodIntersection<z.ZodObject<{
            e: z.ZodOptional<z.ZodString>;
            n: z.ZodOptional<z.ZodString>;
            kty: z.ZodOptional<z.ZodString>;
            x: z.ZodOptional<z.ZodString>;
            y: z.ZodOptional<z.ZodString>;
            crv: z.ZodOptional<z.ZodString>;
            alg: z.ZodOptional<z.ZodString>;
            kid: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
    }, z.core.$strip>>;
    software_id: z.ZodOptional<z.ZodString>;
    software_version: z.ZodOptional<z.ZodString>;
    response_types: z.ZodOptional<z.ZodEnum<{
        code: "code";
        token: "token";
    }>>;
    vp_formats: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    client_id_scheme: z.ZodOptional<z.ZodEnum<{
        "pre-registered": "pre-registered";
        redirect_uri: "redirect_uri";
        entity_id: "entity_id";
        did: "did";
    }>>;
    vcknots_description: z.ZodOptional<z.ZodString>;
    authorization_signed_response_alg: z.ZodOptional<z.ZodString>;
    authorization_encrypted_response_alg: z.ZodOptional<z.ZodString>;
    authorization_encrypted_response_enc: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type VerifierMetadata = z.infer<typeof verifierMetadataSchema>;
export declare const VerifierMetadata: {
    (value?: {
        redirect_uris?: string[];
        token_endpoint_auth_method?: string;
        grant_types?: string;
        client_name?: string;
        client_uri?: string;
        logo_uri?: string;
        scope?: string;
        contacts?: string[];
        tos_uri?: string;
        policy_uri?: string;
        jwks_uri?: string;
        jwks?: {
            keys?: {
                e?: string;
                n?: string;
                kty?: string;
                x?: string;
                y?: string;
                crv?: string;
            }[];
        };
        software_id?: string;
        software_version?: string;
        response_types?: string[];
        vp_formats?: Record<string, unknown>;
        client_id_scheme?: string;
        vcknots_description?: string;
        authorization_signed_response_alg?: string;
        authorization_encrypted_response_alg?: string;
        authorization_encrypted_response_enc?: string;
    }): {
        vp_formats: Record<string, unknown>;
        redirect_uris?: string[] | undefined;
        token_endpoint_auth_method?: "none" | "client_secret_post" | "client_secret_basic" | undefined;
        grant_types?: "authorization_code" | "implicit" | "password" | "client_credentials" | "refresh_token" | "urn:ietf:params:oauth:grant-type:jwt-bearer" | "urn:ietf:params:oauth:grant-type:saml2-bearer" | undefined;
        client_name?: string | undefined;
        client_uri?: string | undefined;
        logo_uri?: string | undefined;
        scope?: string | undefined;
        contacts?: string[] | undefined;
        tos_uri?: string | undefined;
        policy_uri?: string | undefined;
        jwks_uri?: string | undefined;
        jwks?: {
            keys: (({
                e?: string | undefined;
                n?: string | undefined;
                kty?: string | undefined;
                x?: string | undefined;
                y?: string | undefined;
                crv?: string | undefined;
                alg?: string | undefined;
                kid?: string | undefined;
            } & Record<string, unknown>) | undefined)[];
        } | undefined;
        software_id?: string | undefined;
        software_version?: string | undefined;
        response_types?: "code" | "token" | undefined;
        client_id_scheme?: "pre-registered" | "redirect_uri" | "entity_id" | "did" | undefined;
        vcknots_description?: string | undefined;
        authorization_signed_response_alg?: string | undefined;
        authorization_encrypted_response_alg?: string | undefined;
        authorization_encrypted_response_enc?: string | undefined;
    };
    schema: z.ZodObject<{
        redirect_uris: z.ZodOptional<z.ZodArray<z.ZodString>>;
        token_endpoint_auth_method: z.ZodOptional<z.ZodEnum<{
            none: "none";
            client_secret_post: "client_secret_post";
            client_secret_basic: "client_secret_basic";
        }>>;
        grant_types: z.ZodOptional<z.ZodEnum<{
            authorization_code: "authorization_code";
            implicit: "implicit";
            password: "password";
            client_credentials: "client_credentials";
            refresh_token: "refresh_token";
            "urn:ietf:params:oauth:grant-type:jwt-bearer": "urn:ietf:params:oauth:grant-type:jwt-bearer";
            "urn:ietf:params:oauth:grant-type:saml2-bearer": "urn:ietf:params:oauth:grant-type:saml2-bearer";
        }>>;
        client_name: z.ZodOptional<z.ZodString>;
        client_uri: z.ZodOptional<z.ZodString>;
        logo_uri: z.ZodOptional<z.ZodString>;
        scope: z.ZodOptional<z.ZodString>;
        contacts: z.ZodOptional<z.ZodArray<z.ZodString>>;
        tos_uri: z.ZodOptional<z.ZodString>;
        policy_uri: z.ZodOptional<z.ZodString>;
        jwks_uri: z.ZodOptional<z.ZodString>;
        jwks: z.ZodOptional<z.ZodObject<{
            keys: z.ZodArray<z.ZodOptional<z.ZodIntersection<z.ZodObject<{
                e: z.ZodOptional<z.ZodString>;
                n: z.ZodOptional<z.ZodString>;
                kty: z.ZodOptional<z.ZodString>;
                x: z.ZodOptional<z.ZodString>;
                y: z.ZodOptional<z.ZodString>;
                crv: z.ZodOptional<z.ZodString>;
                alg: z.ZodOptional<z.ZodString>;
                kid: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>, z.ZodRecord<z.ZodString, z.ZodUnknown>>>>;
        }, z.core.$strip>>;
        software_id: z.ZodOptional<z.ZodString>;
        software_version: z.ZodOptional<z.ZodString>;
        response_types: z.ZodOptional<z.ZodEnum<{
            code: "code";
            token: "token";
        }>>;
        vp_formats: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        client_id_scheme: z.ZodOptional<z.ZodEnum<{
            "pre-registered": "pre-registered";
            redirect_uri: "redirect_uri";
            entity_id: "entity_id";
            did: "did";
        }>>;
        vcknots_description: z.ZodOptional<z.ZodString>;
        authorization_signed_response_alg: z.ZodOptional<z.ZodString>;
        authorization_encrypted_response_alg: z.ZodOptional<z.ZodString>;
        authorization_encrypted_response_enc: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
