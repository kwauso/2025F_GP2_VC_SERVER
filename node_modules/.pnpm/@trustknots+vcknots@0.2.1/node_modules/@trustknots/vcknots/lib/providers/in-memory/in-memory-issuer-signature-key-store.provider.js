"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryIssuerSignatureKeyStore = void 0;
const inMemoryIssuerSignatureKeyStore = () => {
    const map = new Map();
    return {
        kind: 'issuer-signature-key-store-provider',
        name: 'in-memory-issuer-signature-key-store-provider',
        single: true,
        async save(issuer, pairs) {
            const current = map.get(issuer) ?? [];
            const values = current.filter((c) => !pairs.some((p) => c.privateKey.alg === p.privateKey.alg));
            map.set(issuer, [...values, ...pairs]);
        },
        async fetch(issuer) {
            return map.get(issuer) ?? [];
        },
    };
};
exports.inMemoryIssuerSignatureKeyStore = inMemoryIssuerSignatureKeyStore;
//# sourceMappingURL=in-memory-issuer-signature-key-store.provider.js.map