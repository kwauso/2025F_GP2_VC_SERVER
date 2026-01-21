import { z } from 'zod';
declare const preAuthorizedCodeSchema: z.core.$ZodBranded<z.ZodString, "PreAuthorizedCode">;
export type PreAuthorizedCode = z.infer<typeof preAuthorizedCodeSchema>;
export declare const PreAuthorizedCode: {
    (value?: string): string & z.core.$brand<"PreAuthorizedCode">;
    schema: z.core.$ZodBranded<z.ZodString, "PreAuthorizedCode">;
};
export {};
