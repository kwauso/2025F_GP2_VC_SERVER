import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
declare const authorizationResponseSchema: z.ZodObject<{
    vp_token: z.ZodUnion<[z.ZodUnion<[z.ZodString, z.ZodRecord<z.ZodString, z.ZodUnknown>]>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodRecord<z.ZodString, z.ZodUnknown>]>>]>;
    presentation_submission: z.ZodObject<{
        id: z.ZodString;
        definition_id: z.ZodString;
        descriptor_map: z.ZodArray<z.ZodType<import("./presentation-submission.types").PathNested, unknown, z.core.$ZodTypeInternals<import("./presentation-submission.types").PathNested, unknown>>>;
    }, z.core.$strip>;
    state: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type AuthorizationResponse = z.infer<typeof authorizationResponseSchema>;
export declare const AuthorizationResponse: {
    (value?: DeepPartialUnknown<AuthorizationResponse>): {
        vp_token: string | Record<string, unknown> | (string | Record<string, unknown>)[];
        presentation_submission: {
            id: string;
            definition_id: string;
            descriptor_map: import("./presentation-submission.types").PathNested[];
        };
        state?: string | undefined;
    };
    schema: z.ZodObject<{
        vp_token: z.ZodUnion<[z.ZodUnion<[z.ZodString, z.ZodRecord<z.ZodString, z.ZodUnknown>]>, z.ZodArray<z.ZodUnion<[z.ZodString, z.ZodRecord<z.ZodString, z.ZodUnknown>]>>]>;
        presentation_submission: z.ZodObject<{
            id: z.ZodString;
            definition_id: z.ZodString;
            descriptor_map: z.ZodArray<z.ZodType<import("./presentation-submission.types").PathNested, unknown, z.core.$ZodTypeInternals<import("./presentation-submission.types").PathNested, unknown>>>;
        }, z.core.$strip>;
        state: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
export {};
