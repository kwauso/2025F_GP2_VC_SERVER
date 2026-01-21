import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
declare const dcqlSchema: z.ZodObject<{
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
export type Dcql = z.infer<typeof dcqlSchema>;
export declare const Dcql: {
    (value?: DeepPartialUnknown<Dcql>): {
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
    schema: z.ZodObject<{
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
};
export {};
