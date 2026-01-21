import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
declare const authorizationRequestPeSchema: z.ZodIntersection<z.ZodObject<{
    client_id: z.ZodString;
    state: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodString>;
    client_metadata: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
    transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
    nonce: z.ZodOptional<z.ZodString>;
    response_uri: z.ZodOptional<z.ZodString>;
    redirect_uri: z.ZodOptional<z.ZodString>;
    response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
    client_id_scheme: z.ZodOptional<z.ZodString>;
    client_metadata_uri: z.ZodOptional<z.ZodString>;
    response_mode: z.ZodOptional<z.ZodEnum<{
        direct_post: "direct_post";
        query: "query";
        fragment: "fragment";
    }>>;
    request_uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    presentation_definition: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodOptional<z.ZodString>;
        purpose: z.ZodOptional<z.ZodString>;
        input_descriptors: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            purpose: z.ZodOptional<z.ZodString>;
            format: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            constraints: z.ZodObject<{
                fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    path: z.ZodArray<z.ZodString>;
                    purpose: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    filter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                    optional: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>>;
                limit_disclosure: z.ZodOptional<z.ZodEnum<{
                    required: "required";
                    preferred: "preferred";
                }>>;
            }, z.core.$strip>;
            group: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>>;
        submission_requirements: z.ZodOptional<z.ZodArray<z.ZodType<import("./presentation-definition.types").SubmissionRequirement, unknown, z.core.$ZodTypeInternals<import("./presentation-definition.types").SubmissionRequirement, unknown>>>>;
    }, z.core.$strip>>;
    presentation_definition_uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>;
export type AuthorizationRequestPe = z.infer<typeof authorizationRequestPeSchema>;
export declare const AuthorizationRequestPe: {
    (value?: DeepPartialUnknown<AuthorizationRequestPe>): {
        client_id: string;
        state?: string | undefined;
        scope?: string | undefined;
        client_metadata?: {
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
        } | undefined;
        transaction_data?: string[] | undefined;
        nonce?: string | undefined;
        response_uri?: string | undefined;
        redirect_uri?: string | undefined;
        response_type?: string | undefined;
        client_id_scheme?: string | undefined;
        client_metadata_uri?: string | undefined;
        response_mode?: "direct_post" | "query" | "fragment" | undefined;
        request_uri?: string | undefined;
    } & {
        presentation_definition?: {
            id: string;
            name?: string | undefined;
            purpose?: string | undefined;
            input_descriptors?: {
                id: string;
                constraints: {
                    fields?: {
                        path: string[];
                        id?: string | undefined;
                        purpose?: string | undefined;
                        name?: string | undefined;
                        filter?: Record<string, unknown> | undefined;
                        optional?: boolean | undefined;
                    }[] | undefined;
                    limit_disclosure?: "required" | "preferred" | undefined;
                };
                name?: string | undefined;
                purpose?: string | undefined;
                format?: Record<string, unknown> | undefined;
                group?: string[] | undefined;
            }[] | undefined;
            submission_requirements?: import("./presentation-definition.types").SubmissionRequirement[] | undefined;
        } | undefined;
        presentation_definition_uri?: string | undefined;
    };
    schema: z.ZodIntersection<z.ZodObject<{
        client_id: z.ZodString;
        state: z.ZodOptional<z.ZodString>;
        scope: z.ZodOptional<z.ZodString>;
        client_metadata: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
        nonce: z.ZodOptional<z.ZodString>;
        response_uri: z.ZodOptional<z.ZodString>;
        redirect_uri: z.ZodOptional<z.ZodString>;
        response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
        client_id_scheme: z.ZodOptional<z.ZodString>;
        client_metadata_uri: z.ZodOptional<z.ZodString>;
        response_mode: z.ZodOptional<z.ZodEnum<{
            direct_post: "direct_post";
            query: "query";
            fragment: "fragment";
        }>>;
        request_uri: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        presentation_definition: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            purpose: z.ZodOptional<z.ZodString>;
            input_descriptors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodOptional<z.ZodString>;
                purpose: z.ZodOptional<z.ZodString>;
                format: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                constraints: z.ZodObject<{
                    fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        path: z.ZodArray<z.ZodString>;
                        purpose: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        filter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                        optional: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>>;
                    limit_disclosure: z.ZodOptional<z.ZodEnum<{
                        required: "required";
                        preferred: "preferred";
                    }>>;
                }, z.core.$strip>;
                group: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>>;
            submission_requirements: z.ZodOptional<z.ZodArray<z.ZodType<import("./presentation-definition.types").SubmissionRequirement, unknown, z.core.$ZodTypeInternals<import("./presentation-definition.types").SubmissionRequirement, unknown>>>>;
        }, z.core.$strip>>;
        presentation_definition_uri: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
};
declare const authorizationRequestDcqlSchema: z.ZodIntersection<z.ZodObject<{
    client_id: z.ZodString;
    state: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodString>;
    client_metadata: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
    transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
    nonce: z.ZodOptional<z.ZodString>;
    response_uri: z.ZodOptional<z.ZodString>;
    redirect_uri: z.ZodOptional<z.ZodString>;
    response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
    client_id_scheme: z.ZodOptional<z.ZodString>;
    client_metadata_uri: z.ZodOptional<z.ZodString>;
    response_mode: z.ZodOptional<z.ZodEnum<{
        direct_post: "direct_post";
        query: "query";
        fragment: "fragment";
    }>>;
    request_uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    dcql_query: z.ZodObject<{
        credentials: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            format: z.ZodString;
            meta: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            claims: z.ZodArray<z.ZodObject<{
                path: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>>;
export type AuthorizationRequestDcql = z.infer<typeof authorizationRequestDcqlSchema>;
export declare const AuthorizationRequestDcql: {
    (value?: DeepPartialUnknown<AuthorizationRequestDcql>): {
        client_id: string;
        state?: string | undefined;
        scope?: string | undefined;
        client_metadata?: {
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
        } | undefined;
        transaction_data?: string[] | undefined;
        nonce?: string | undefined;
        response_uri?: string | undefined;
        redirect_uri?: string | undefined;
        response_type?: string | undefined;
        client_id_scheme?: string | undefined;
        client_metadata_uri?: string | undefined;
        response_mode?: "direct_post" | "query" | "fragment" | undefined;
        request_uri?: string | undefined;
    } & {
        dcql_query: {
            credentials: {
                id: string;
                format: string;
                meta: Record<string, unknown>;
                claims: {
                    path: string[];
                }[];
            }[];
        };
    };
    schema: z.ZodIntersection<z.ZodObject<{
        client_id: z.ZodString;
        state: z.ZodOptional<z.ZodString>;
        scope: z.ZodOptional<z.ZodString>;
        client_metadata: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
        nonce: z.ZodOptional<z.ZodString>;
        response_uri: z.ZodOptional<z.ZodString>;
        redirect_uri: z.ZodOptional<z.ZodString>;
        response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
        client_id_scheme: z.ZodOptional<z.ZodString>;
        client_metadata_uri: z.ZodOptional<z.ZodString>;
        response_mode: z.ZodOptional<z.ZodEnum<{
            direct_post: "direct_post";
            query: "query";
            fragment: "fragment";
        }>>;
        request_uri: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        dcql_query: z.ZodObject<{
            credentials: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                format: z.ZodString;
                meta: z.ZodRecord<z.ZodString, z.ZodUnknown>;
                claims: z.ZodArray<z.ZodObject<{
                    path: z.ZodArray<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
};
declare const authorizationRequestSchema: z.ZodUnion<[z.ZodIntersection<z.ZodObject<{
    client_id: z.ZodString;
    state: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodString>;
    client_metadata: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
    transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
    nonce: z.ZodOptional<z.ZodString>;
    response_uri: z.ZodOptional<z.ZodString>;
    redirect_uri: z.ZodOptional<z.ZodString>;
    response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
    client_id_scheme: z.ZodOptional<z.ZodString>;
    client_metadata_uri: z.ZodOptional<z.ZodString>;
    response_mode: z.ZodOptional<z.ZodEnum<{
        direct_post: "direct_post";
        query: "query";
        fragment: "fragment";
    }>>;
    request_uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    dcql_query: z.ZodObject<{
        credentials: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            format: z.ZodString;
            meta: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            claims: z.ZodArray<z.ZodObject<{
                path: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>>, z.ZodIntersection<z.ZodObject<{
    client_id: z.ZodString;
    state: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodString>;
    client_metadata: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
    transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
    nonce: z.ZodOptional<z.ZodString>;
    response_uri: z.ZodOptional<z.ZodString>;
    redirect_uri: z.ZodOptional<z.ZodString>;
    response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
    client_id_scheme: z.ZodOptional<z.ZodString>;
    client_metadata_uri: z.ZodOptional<z.ZodString>;
    response_mode: z.ZodOptional<z.ZodEnum<{
        direct_post: "direct_post";
        query: "query";
        fragment: "fragment";
    }>>;
    request_uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    presentation_definition: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodOptional<z.ZodString>;
        purpose: z.ZodOptional<z.ZodString>;
        input_descriptors: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            purpose: z.ZodOptional<z.ZodString>;
            format: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            constraints: z.ZodObject<{
                fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    path: z.ZodArray<z.ZodString>;
                    purpose: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    filter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                    optional: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>>;
                limit_disclosure: z.ZodOptional<z.ZodEnum<{
                    required: "required";
                    preferred: "preferred";
                }>>;
            }, z.core.$strip>;
            group: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>>;
        submission_requirements: z.ZodOptional<z.ZodArray<z.ZodType<import("./presentation-definition.types").SubmissionRequirement, unknown, z.core.$ZodTypeInternals<import("./presentation-definition.types").SubmissionRequirement, unknown>>>>;
    }, z.core.$strip>>;
    presentation_definition_uri: z.ZodOptional<z.ZodString>;
}, z.core.$strip>>]>;
export type AuthorizationRequest = z.infer<typeof authorizationRequestSchema>;
export declare const AuthorizationRequest: {
    (value?: DeepPartialUnknown<AuthorizationRequest>): ({
        client_id: string;
        state?: string | undefined;
        scope?: string | undefined;
        client_metadata?: {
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
        } | undefined;
        transaction_data?: string[] | undefined;
        nonce?: string | undefined;
        response_uri?: string | undefined;
        redirect_uri?: string | undefined;
        response_type?: string | undefined;
        client_id_scheme?: string | undefined;
        client_metadata_uri?: string | undefined;
        response_mode?: "direct_post" | "query" | "fragment" | undefined;
        request_uri?: string | undefined;
    } & {
        presentation_definition?: {
            id: string;
            name?: string | undefined;
            purpose?: string | undefined;
            input_descriptors?: {
                id: string;
                constraints: {
                    fields?: {
                        path: string[];
                        id?: string | undefined;
                        purpose?: string | undefined;
                        name?: string | undefined;
                        filter?: Record<string, unknown> | undefined;
                        optional?: boolean | undefined;
                    }[] | undefined;
                    limit_disclosure?: "required" | "preferred" | undefined;
                };
                name?: string | undefined;
                purpose?: string | undefined;
                format?: Record<string, unknown> | undefined;
                group?: string[] | undefined;
            }[] | undefined;
            submission_requirements?: import("./presentation-definition.types").SubmissionRequirement[] | undefined;
        } | undefined;
        presentation_definition_uri?: string | undefined;
    }) | ({
        client_id: string;
        state?: string | undefined;
        scope?: string | undefined;
        client_metadata?: {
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
        } | undefined;
        transaction_data?: string[] | undefined;
        nonce?: string | undefined;
        response_uri?: string | undefined;
        redirect_uri?: string | undefined;
        response_type?: string | undefined;
        client_id_scheme?: string | undefined;
        client_metadata_uri?: string | undefined;
        response_mode?: "direct_post" | "query" | "fragment" | undefined;
        request_uri?: string | undefined;
    } & {
        dcql_query: {
            credentials: {
                id: string;
                format: string;
                meta: Record<string, unknown>;
                claims: {
                    path: string[];
                }[];
            }[];
        };
    });
    schema: z.ZodUnion<[z.ZodIntersection<z.ZodObject<{
        client_id: z.ZodString;
        state: z.ZodOptional<z.ZodString>;
        scope: z.ZodOptional<z.ZodString>;
        client_metadata: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
        nonce: z.ZodOptional<z.ZodString>;
        response_uri: z.ZodOptional<z.ZodString>;
        redirect_uri: z.ZodOptional<z.ZodString>;
        response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
        client_id_scheme: z.ZodOptional<z.ZodString>;
        client_metadata_uri: z.ZodOptional<z.ZodString>;
        response_mode: z.ZodOptional<z.ZodEnum<{
            direct_post: "direct_post";
            query: "query";
            fragment: "fragment";
        }>>;
        request_uri: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        dcql_query: z.ZodObject<{
            credentials: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                format: z.ZodString;
                meta: z.ZodRecord<z.ZodString, z.ZodUnknown>;
                claims: z.ZodArray<z.ZodObject<{
                    path: z.ZodArray<z.ZodString>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>;
    }, z.core.$strip>>, z.ZodIntersection<z.ZodObject<{
        client_id: z.ZodString;
        state: z.ZodOptional<z.ZodString>;
        scope: z.ZodOptional<z.ZodString>;
        client_metadata: z.ZodOptional<z.ZodObject<{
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
        }, z.core.$strip>>;
        transaction_data: z.ZodOptional<z.ZodArray<z.ZodString>>;
        nonce: z.ZodOptional<z.ZodString>;
        response_uri: z.ZodOptional<z.ZodString>;
        redirect_uri: z.ZodOptional<z.ZodString>;
        response_type: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<"vp_token">, z.ZodLiteral<"id_token">, z.ZodString]>>;
        client_id_scheme: z.ZodOptional<z.ZodString>;
        client_metadata_uri: z.ZodOptional<z.ZodString>;
        response_mode: z.ZodOptional<z.ZodEnum<{
            direct_post: "direct_post";
            query: "query";
            fragment: "fragment";
        }>>;
        request_uri: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        presentation_definition: z.ZodOptional<z.ZodObject<{
            id: z.ZodString;
            name: z.ZodOptional<z.ZodString>;
            purpose: z.ZodOptional<z.ZodString>;
            input_descriptors: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodOptional<z.ZodString>;
                purpose: z.ZodOptional<z.ZodString>;
                format: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                constraints: z.ZodObject<{
                    fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        path: z.ZodArray<z.ZodString>;
                        purpose: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        filter: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
                        optional: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>>;
                    limit_disclosure: z.ZodOptional<z.ZodEnum<{
                        required: "required";
                        preferred: "preferred";
                    }>>;
                }, z.core.$strip>;
                group: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>>;
            submission_requirements: z.ZodOptional<z.ZodArray<z.ZodType<import("./presentation-definition.types").SubmissionRequirement, unknown, z.core.$ZodTypeInternals<import("./presentation-definition.types").SubmissionRequirement, unknown>>>>;
        }, z.core.$strip>>;
        presentation_definition_uri: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>]>;
};
export {};
