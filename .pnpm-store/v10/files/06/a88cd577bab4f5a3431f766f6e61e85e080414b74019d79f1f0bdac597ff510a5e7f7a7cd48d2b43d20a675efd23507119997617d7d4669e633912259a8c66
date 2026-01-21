"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryAuthzServerMetadata = void 0;
const inMemoryAuthzServerMetadata = () => {
    const servers = new Map();
    return {
        kind: 'authz-server-metadata-store-provider',
        name: 'in-memory-authz-server-metadata-store-provider',
        single: true,
        async fetch(issuer) {
            return servers.get(issuer) ?? null;
        },
        async save(metadata) {
            servers.set(metadata.issuer, metadata);
        },
    };
};
exports.inMemoryAuthzServerMetadata = inMemoryAuthzServerMetadata;
//# sourceMappingURL=in-memory-authz-metadata-store.provider.js.map