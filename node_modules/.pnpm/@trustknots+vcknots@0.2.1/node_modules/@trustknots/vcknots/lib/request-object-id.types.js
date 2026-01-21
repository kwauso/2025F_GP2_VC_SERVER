"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestObjectId = void 0;
const zod_1 = require("zod");
const requestObjectIdSchema = zod_1.z.string().brand('RequestObjectId');
const RequestObjectId = (value) => requestObjectIdSchema.parse(value);
exports.RequestObjectId = RequestObjectId;
exports.RequestObjectId.schema = requestObjectIdSchema;
//# sourceMappingURL=request-object-id.types.js.map