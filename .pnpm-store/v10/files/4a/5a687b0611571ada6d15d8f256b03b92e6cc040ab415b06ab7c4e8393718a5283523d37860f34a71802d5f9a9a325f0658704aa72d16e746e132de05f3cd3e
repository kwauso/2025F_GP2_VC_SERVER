"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryCnonceStore = void 0;
const inMemoryCnonceStore = (option) => {
    const cNonceStates = new Map();
    return {
        kind: 'cnonce-store-provider',
        name: 'in-memory-cnonce-provider',
        single: true,
        async save(cnonce) {
            const expiresAt = new Date().getTime() + (option?.c_nonce_expire_in ?? 60 * 5 * 1000); // 5 minutes
            cNonceStates.set(cnonce, {
                c_nonce: cnonce,
                c_nonce_expires_at: expiresAt,
            });
            return;
        },
        async validate(cnonce) {
            const cnonceState = cNonceStates.get(cnonce);
            if (!cnonceState) {
                return false;
            }
            if (new Date().getTime() > cnonceState.c_nonce_expires_at) {
                return false;
            }
            return true;
        },
        async revoke(cnonce) {
            cNonceStates.delete(cnonce);
            return;
        },
    };
};
exports.inMemoryCnonceStore = inMemoryCnonceStore;
//# sourceMappingURL=in-memory-cnonce-store.provider.js.map