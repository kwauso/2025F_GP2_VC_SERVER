import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
export type PathNested = {
    id: string;
    format: string;
    path: string;
    path_nested?: PathNested;
};
declare const presentationSubmissionSchema: z.ZodObject<{
    id: z.ZodString;
    definition_id: z.ZodString;
    descriptor_map: z.ZodArray<z.ZodType<PathNested, unknown, z.core.$ZodTypeInternals<PathNested, unknown>>>;
}, z.core.$strip>;
export type PresentationSubmission = z.infer<typeof presentationSubmissionSchema>;
export declare const PresentationSubmission: {
    (value?: DeepPartialUnknown<PresentationSubmission>): {
        id: string;
        definition_id: string;
        descriptor_map: PathNested[];
    };
    schema: z.ZodObject<{
        id: z.ZodString;
        definition_id: z.ZodString;
        descriptor_map: z.ZodArray<z.ZodType<PathNested, unknown, z.core.$ZodTypeInternals<PathNested, unknown>>>;
    }, z.core.$strip>;
};
export {};
