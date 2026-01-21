"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientId = void 0;
const zod_1 = require("zod");
const clientIdSchema = zod_1.z.string().url().brand('ClientId');
const ClientId = (value) => clientIdSchema.parse(value);
exports.ClientId = ClientId;
exports.ClientId.schema = clientIdSchema;
//# sourceMappingURL=client-id.types.js.map