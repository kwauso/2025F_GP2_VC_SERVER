"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DcqlQuery = void 0;
const zod_1 = require("zod");
const dcqlQuerySchema = zod_1.z.object({
    credentials: zod_1.z.array(
    // FIXME: Review the implementation based on the specification
    zod_1.z.object({
        id: zod_1.z.string(),
        format: zod_1.z.string(),
        meta: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()),
        claims: zod_1.z.array(zod_1.z.object({ path: zod_1.z.array(zod_1.z.string()) })),
    })),
});
const DcqlQuery = (value) => dcqlQuerySchema.parse(value);
exports.DcqlQuery = DcqlQuery;
exports.DcqlQuery.schema = dcqlQuerySchema;
//# sourceMappingURL=dcql-query.types.js.map