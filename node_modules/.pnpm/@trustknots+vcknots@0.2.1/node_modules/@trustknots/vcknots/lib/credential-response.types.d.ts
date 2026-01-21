import { z } from 'zod';
declare const credentialResponseSchema: z.ZodObject<{
    credential: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodString>]>>;
    transaction_id: z.ZodOptional<z.ZodString>;
    notification_id: z.ZodOptional<z.ZodString>;
    c_nonce: z.ZodOptional<z.ZodString>;
    c_nonce_expires_in: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type CredentialResponse = z.infer<typeof credentialResponseSchema>;
export {};
