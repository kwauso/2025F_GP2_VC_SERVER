import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
declare const transactionDataSchema: z.ZodObject<{
    type: z.ZodString;
    credential_ids: z.ZodArray<z.ZodString>;
    transaction_data_hashes_alg: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export type TransactionData = z.infer<typeof transactionDataSchema>;
export declare const TransactionData: {
    (value?: DeepPartialUnknown<TransactionData>): {
        type: string;
        credential_ids: string[];
        transaction_data_hashes_alg?: string[] | undefined;
    };
    schema: z.ZodObject<{
        type: z.ZodString;
        credential_ids: z.ZodArray<z.ZodString>;
        transaction_data_hashes_alg: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
};
export {};
