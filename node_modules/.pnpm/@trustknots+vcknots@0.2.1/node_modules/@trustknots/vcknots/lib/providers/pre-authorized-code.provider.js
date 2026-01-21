"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.preAuthorizedCode = void 0;
const node_crypto_1 = require("node:crypto");
const pre_authorized_code_types_1 = require("../pre-authorized-code.types");
const preAuthorizedCode = () => {
    return {
        kind: 'pre-authorized-code-provider',
        name: 'default-pre-authorized-code-provider',
        single: true,
        async generate() {
            return (0, pre_authorized_code_types_1.PreAuthorizedCode)((0, node_crypto_1.randomUUID)().replaceAll('-', ''));
        },
    };
};
exports.preAuthorizedCode = preAuthorizedCode;
//# sourceMappingURL=pre-authorized-code.provider.js.map