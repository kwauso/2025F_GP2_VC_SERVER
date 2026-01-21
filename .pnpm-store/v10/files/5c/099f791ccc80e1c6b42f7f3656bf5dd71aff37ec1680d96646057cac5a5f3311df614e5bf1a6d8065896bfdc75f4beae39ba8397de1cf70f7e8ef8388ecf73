import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
declare const dcqlQuerySchema: z.ZodObject<{
    credentials: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        format: z.ZodString;
        meta: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        claims: z.ZodArray<z.ZodObject<{
            path: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type DcqlQuery = z.infer<typeof dcqlQuerySchema>;
export declare const DcqlQuery: {
    (value?: DeepPartialUnknown<DcqlQuery>): {
        credentials: {
            id: string;
            format: string;
            meta: Record<string, unknown>;
            claims: {
                path: string[];
            }[];
        }[];
    };
    schema: z.ZodObject<{
        credentials: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            format: z.ZodString;
            meta: z.ZodRecord<z.ZodString, z.ZodUnknown>;
            claims: z.ZodArray<z.ZodObject<{
                path: z.ZodArray<z.ZodString>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
};
export {};
