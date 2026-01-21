"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const zod_1 = require("zod");
const credentialResponseSchema = zod_1.z.object({
    // string for JWT
    credential: zod_1.z.string().or(zod_1.z.array(zod_1.z.string())).optional(),
    transaction_id: zod_1.z.string().optional(),
    notification_id: zod_1.z.string().optional(),
    c_nonce: zod_1.z.string().optional(),
    c_nonce_expires_in: zod_1.z.number().optional(),
});
//# sourceMappingURL=credential-response.types.js.map