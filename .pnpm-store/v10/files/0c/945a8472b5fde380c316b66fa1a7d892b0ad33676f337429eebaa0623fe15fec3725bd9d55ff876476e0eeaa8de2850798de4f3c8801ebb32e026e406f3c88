"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryVerifierMetadataStore = void 0;
const inMemoryVerifierMetadataStore = () => {
    const verifiers = new Map();
    return {
        kind: 'verifier-metadata-store-provider',
        name: 'in-memory-verifier-metadata-store-provider',
        single: true,
        async fetch(verifier) {
            const metadata = verifiers.get(verifier) ?? null;
            if (metadata == null)
                return null;
            return metadata;
        },
        async save(id, metadata) {
            verifiers.set(id, metadata);
        },
    };
};
exports.inMemoryVerifierMetadataStore = inMemoryVerifierMetadataStore;
//# sourceMappingURL=in-memory-verifier-metadata-store.provider.js.map