"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialQueryOptions = void 0;
const zod_1 = require("zod");
const dcql_type_1 = require("./dcql.type");
const presentation_exchange_types_1 = require("./presentation-exchange.types");
const credentialQueryOptionsSchema = zod_1.z.union([
    zod_1.z.object({
        kind: zod_1.z.literal('presentation-exchange'),
        query: presentation_exchange_types_1.PresentationExchange.schema,
    }),
    zod_1.z.object({
        kind: zod_1.z.literal('dcql'),
        query: dcql_type_1.Dcql.schema,
    }),
]);
const CredentialQueryOptions = (value) => credentialQueryOptionsSchema.parse(value);
exports.CredentialQueryOptions = CredentialQueryOptions;
exports.CredentialQueryOptions.schema = credentialQueryOptionsSchema;
//# sourceMappingURL=credential-query.type.js.map