"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtContentSchema = exports.JwtPayloadSchema = exports.JwtHeaderSchema = void 0;
const zod_1 = require("zod");
exports.JwtHeaderSchema = zod_1.z.object({
    alg: zod_1.z.string(),
    typ: zod_1.z.string().optional(),
    kid: zod_1.z.string().optional(),
    jwk: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional(),
    x5c: zod_1.z.array(zod_1.z.string()).optional(),
    x5u: zod_1.z.string().optional(),
    jku: zod_1.z.string().optional(),
    x5t: zod_1.z.string().optional(),
    crit: zod_1.z.array(zod_1.z.string()).optional(),
});
exports.JwtPayloadSchema = zod_1.z
    .object({
    iss: zod_1.z.string().optional(),
    sub: zod_1.z.string().optional(),
    aud: zod_1.z.union([zod_1.z.string(), zod_1.z.array(zod_1.z.string())]).optional(),
    exp: zod_1.z.number().optional(),
    nbf: zod_1.z.number().optional(),
    iat: zod_1.z.number().optional(),
    jti: zod_1.z.string().optional(),
})
    .catchall(zod_1.z.unknown());
exports.JwtContentSchema = zod_1.z.object({
    header: exports.JwtHeaderSchema,
    payload: exports.JwtPayloadSchema,
});
//# sourceMappingURL=jwt.types.js.map