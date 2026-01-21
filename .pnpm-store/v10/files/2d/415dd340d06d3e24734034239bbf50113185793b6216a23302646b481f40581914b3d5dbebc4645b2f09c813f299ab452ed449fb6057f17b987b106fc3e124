"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifierSignatureKey = void 0;
const jose_1 = require("jose");
const errors_1 = require("../errors");
const provider_registry_1 = require("./provider.registry");
const verifierSignatureKey = (options) => {
    const alg = options?.alg ?? 'ES256';
    return {
        kind: 'verifier-signature-key-provider',
        name: 'default-verifier-signature-key-provider',
        single: false,
        ...provider_registry_1.withProviderRegistry,
        async generate() {
            const { publicKey, privateKey } = await (0, jose_1.generateKeyPair)(alg, {
                extractable: true,
            });
            const publicJwk = await (0, jose_1.exportJWK)(publicKey);
            const privateJwk = await (0, jose_1.exportJWK)(privateKey);
            const kid = await (0, jose_1.calculateJwkThumbprint)(publicJwk);
            return {
                publicKey: { ...publicJwk, alg, kid },
                privateKey: { ...privateJwk, alg },
            };
        },
        async sign(verifierId, keyAlg, jwtPayload, jwtHeader) {
            try {
                const keyStore$ = this.providers.get('verifier-signature-key-store-provider');
                const privateKey = await keyStore$.fetchPrivate(verifierId, keyAlg);
                if (!privateKey) {
                    throw (0, errors_1.raise)('AUTHZ_VERIFIER_KEY_NOT_FOUND', {
                        message: 'Verifier private key not found.',
                    });
                }
                const signer = new jose_1.CompactSign(new TextEncoder().encode(JSON.stringify(jwtPayload)));
                signer.setProtectedHeader({ ...jwtHeader });
                const jws = await signer.sign(privateKey);
                const [, , signature] = jws.split('.');
                return signature;
            }
            catch (error) {
                throw (0, errors_1.raise)('INTERNAL_SERVER_ERROR', { message: `sign error: ${error}` });
            }
        },
        canHandle(keyAlg) {
            return keyAlg === alg;
        },
    };
};
exports.verifierSignatureKey = verifierSignatureKey;
//# sourceMappingURL=verifier-signature-key.provider.js.map