"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.transactionData = void 0;
const base64url_1 = __importDefault(require("base64url"));
const transactionData = () => {
    return {
        kind: 'transaction-data-provider',
        name: 'default-transaction-data-provider',
        single: true,
        generate(type, credential_ids, transaction_data_hashes_alg) {
            const data = {
                type,
                credential_ids,
                transaction_data_hashes_alg: transaction_data_hashes_alg || ['sha256'],
            };
            return base64url_1.default.encode(JSON.stringify(data));
        },
    };
};
exports.transactionData = transactionData;
//# sourceMappingURL=transaction-data.provider.js.map