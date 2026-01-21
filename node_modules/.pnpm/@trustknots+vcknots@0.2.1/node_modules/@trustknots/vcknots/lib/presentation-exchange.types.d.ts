import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
declare const presentationExchangeSchema: z.ZodObject<{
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
export type PresentationExchange = z.infer<typeof presentationExchangeSchema>;
export declare const PresentationExchange: {
    (value?: DeepPartialUnknown<PresentationExchange>): {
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
    schema: z.ZodObject<{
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
};
export {};
