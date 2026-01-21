import { z } from 'zod';
import { Dcql } from './dcql.type';
import { PresentationExchange } from './presentation-exchange.types';
import { DeepPartialUnknown } from './type.utils';
declare const credentialQueryOptionsSchema: z.ZodUnion<readonly [z.ZodObject<{
    kind: z.ZodLiteral<"presentation-exchange">;
    query: z.ZodObject<{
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
    }, z.core.$strip>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"dcql">;
    query: z.ZodObject<{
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
    }, z.core.$strip>;
}, z.core.$strip>]>;
export type CredentialQueryOptions = z.infer<typeof credentialQueryOptionsSchema>;
export declare const CredentialQueryOptions: {
    (value?: DeepPartialUnknown<CredentialQueryOptions>): {
        kind: "presentation-exchange";
        query: {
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
    } | {
        kind: "dcql";
        query: {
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
    };
    schema: z.ZodUnion<readonly [z.ZodObject<{
        kind: z.ZodLiteral<"presentation-exchange">;
        query: z.ZodObject<{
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
        }, z.core.$strip>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"dcql">;
        query: z.ZodObject<{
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
        }, z.core.$strip>;
    }, z.core.$strip>]>;
};
export type CredentialQuery = PresentationExchange | Dcql;
export type CredentialQueryType = 'presentation-exchange' | 'dcql';
export {};
