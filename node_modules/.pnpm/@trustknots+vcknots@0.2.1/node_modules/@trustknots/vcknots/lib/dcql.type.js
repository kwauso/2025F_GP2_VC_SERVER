"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dcql = void 0;
const zod_1 = require("zod");
const dcql_query_types_1 = require("./dcql-query.types");
const dcqlSchema = zod_1.z.object({
    dcql_query: dcql_query_types_1.DcqlQuery.schema,
});
const Dcql = (value) => dcqlSchema.parse(value);
exports.Dcql = Dcql;
exports.Dcql.schema = dcqlSchema;
//# sourceMappingURL=dcql.type.js.map