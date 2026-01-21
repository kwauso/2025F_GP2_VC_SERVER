"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryIssuerMetadataStore = void 0;
const inMemoryIssuerMetadataStore = () => {
    const issuers = new Map();
    return {
        kind: 'issuer-metadata-store-provider',
        name: 'in-memory-issuer-metadata-store-provider',
        single: true,
        async fetch(issuer) {
            return issuers.get(issuer) ?? null;
        },
        async save(issuer) {
            issuers.set(issuer.credential_issuer, issuer);
        },
    };
};
exports.inMemoryIssuerMetadataStore = inMemoryIssuerMetadataStore;
//# sourceMappingURL=in-memory-issuer-metadata-store.provider.js.map