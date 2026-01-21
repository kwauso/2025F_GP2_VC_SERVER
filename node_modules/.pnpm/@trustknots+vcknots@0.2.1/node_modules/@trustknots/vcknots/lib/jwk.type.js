"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwkSetSchema = exports.jwkSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.jwkSchema = zod_1.default
    .looseObject({
    e: zod_1.default.string().optional(),
    n: zod_1.default.string().optional(),
    kty: zod_1.default.string().optional(),
    x: zod_1.default.string().optional(),
    y: zod_1.default.string().optional(),
    crv: zod_1.default.string().optional(),
})
    .catchall(zod_1.default.unknown());
exports.jwkSetSchema = zod_1.default.object({
    keys: zod_1.default.array(exports.jwkSchema),
});
//# sourceMappingURL=jwk.type.js.map