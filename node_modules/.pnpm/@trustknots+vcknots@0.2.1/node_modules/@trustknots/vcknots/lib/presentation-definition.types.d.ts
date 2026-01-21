import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
export type SubmissionRequirement = {
    rule: 'all' | 'pick';
    min?: number;
    max?: number;
    from?: string;
    from_nested?: SubmissionRequirement[];
};
export declare const presentationDefinitionSchema: z.ZodObject<{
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
    submission_requirements: z.ZodOptional<z.ZodArray<z.ZodType<SubmissionRequirement, unknown, z.core.$ZodTypeInternals<SubmissionRequirement, unknown>>>>;
}, z.core.$strip>;
export type PresentationDefinition = z.infer<typeof presentationDefinitionSchema>;
export declare const PresentationDefinition: {
    (value?: DeepPartialUnknown<PresentationDefinition>): {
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
        submission_requirements?: SubmissionRequirement[] | undefined;
    };
    schema: z.ZodObject<{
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
        submission_requirements: z.ZodOptional<z.ZodArray<z.ZodType<SubmissionRequirement, unknown, z.core.$ZodTypeInternals<SubmissionRequirement, unknown>>>>;
    }, z.core.$strip>;
};
