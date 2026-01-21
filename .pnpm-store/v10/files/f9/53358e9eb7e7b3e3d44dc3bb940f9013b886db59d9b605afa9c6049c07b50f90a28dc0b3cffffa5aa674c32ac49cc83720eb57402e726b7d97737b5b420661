"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryAuthzSignatureKeyStore = void 0;
const vcknots_error_1 = require("../../errors/vcknots.error");
const inMemoryAuthzSignatureKeyStore = (option) => {
    const map = new Map();
    return {
        kind: 'authz-signature-key-store-provider',
        name: 'in-memory-authz-signature-key-store-provider',
        single: true,
        async save(authz, pair) {
            map.set(authz, pair);
        },
        async fetch(authz) {
            return (map.get(authz) ??
                (0, vcknots_error_1.raise)('ILLEGAL_STATE', {
                    message: `Authorization server issuer has no signature key: ${authz}. Please save the signature key before fetching.`,
                }));
        },
    };
};
exports.inMemoryAuthzSignatureKeyStore = inMemoryAuthzSignatureKeyStore;
//# sourceMappingURL=in-memory-authz-signature-key-store.provider.js.map