"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtVcIssuerResponseSchema = void 0;
const zod_1 = require("zod");
const jwk_type_1 = require("./jwk.type");
// https://www.ietf.org/archive/id/draft-ietf-oauth-sd-jwt-vc-03.html#name-jwt-vc-issuer-metadata-resp
exports.jwtVcIssuerResponseSchema = zod_1.z.object({
    issuer: zod_1.z.string(),
    jwks_uri: zod_1.z.string().url().optional(),
    jwks: zod_1.z
        .object({
        keys: zod_1.z.array(jwk_type_1.jwkSchema),
    })
        .optional(),
});
//# sourceMappingURL=jwt-vc-issuer.types.js.map