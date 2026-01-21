"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionData = void 0;
const zod_1 = require("zod");
const transactionDataSchema = zod_1.z.object({
    type: zod_1.z.string(),
    credential_ids: zod_1.z.array(zod_1.z.string()),
    transaction_data_hashes_alg: zod_1.z.array(zod_1.z.string()).optional(),
});
const TransactionData = (value) => transactionDataSchema.parse(value);
exports.TransactionData = TransactionData;
exports.TransactionData.schema = transactionDataSchema;
//# sourceMappingURL=transaction-data.types.js.map