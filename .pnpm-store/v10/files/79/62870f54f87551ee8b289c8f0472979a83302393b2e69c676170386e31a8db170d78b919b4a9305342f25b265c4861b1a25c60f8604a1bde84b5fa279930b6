"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cnonce = void 0;
const node_crypto_1 = require("node:crypto");
const cnonce_types_1 = require("../cnonce.types");
const cnonce = () => {
    return {
        kind: 'cnonce-provider',
        name: 'default-cnonce-provider',
        single: true,
        async generate() {
            return (0, cnonce_types_1.Cnonce)((0, node_crypto_1.randomUUID)().replaceAll('-', ''));
        },
    };
};
exports.cnonce = cnonce;
//# sourceMappingURL=cnonce.provider.js.map