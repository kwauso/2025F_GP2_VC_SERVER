"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cnonce = void 0;
const zod_1 = require("zod");
const cnonceSchema = zod_1.z.string().brand('Cnonce');
const Cnonce = (value) => cnonceSchema.parse(value);
exports.Cnonce = Cnonce;
exports.Cnonce.schema = cnonceSchema;
//# sourceMappingURL=cnonce.types.js.map