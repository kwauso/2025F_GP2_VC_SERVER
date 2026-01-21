"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryVerifierCertificateStore = void 0;
const inMemoryVerifierCertificateStore = () => {
    const map = new Map();
    return {
        kind: 'verifier-certificate-store-provider',
        name: 'in-memory-verifier-certificate-store-provider',
        single: true,
        async save(verifier, cert) {
            map.set(verifier, cert);
        },
        async fetch(verifier) {
            const cert = map.get(verifier) ?? [];
            return cert.map((c) => c
                .replace(/-----BEGIN CERTIFICATE-----/g, '')
                .replace(/-----END CERTIFICATE-----/g, '')
                .replace(/\r\n/g, ''));
        },
    };
};
exports.inMemoryVerifierCertificateStore = inMemoryVerifierCertificateStore;
//# sourceMappingURL=in-memory-verifier-certificate-store.provider.js.map