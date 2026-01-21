"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.issuerSignatureKey = void 0;
const jose_1 = require("jose");
const errors_1 = require("../errors");
const issuerSignatureKey = (options) => {
    const alg = options?.alg ?? 'ES256';
    return {
        kind: 'issuer-signature-key-provider',
        name: 'default-issuer-signature-key-provider',
        single: false,
        async generate() {
            const { publicKey, privateKey } = await (0, jose_1.generateKeyPair)(alg, {
                extractable: true,
            });
            const publicJwk = await (0, jose_1.exportJWK)(publicKey);
            const privateJwk = await (0, jose_1.exportJWK)(privateKey);
            return {
                publicKey: { ...publicJwk, alg },
                privateKey: { ...privateJwk, alg },
            };
        },
        async sign(privateKey, keyAlg, jwtPayload, jwtHeader) {
            try {
                const key = await (0, jose_1.importJWK)(privateKey, keyAlg);
                const signer = new jose_1.CompactSign(new TextEncoder().encode(JSON.stringify(jwtPayload)));
                signer.setProtectedHeader({ ...jwtHeader });
                const jws = await signer.sign(key);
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
exports.issuerSignatureKey = issuerSignatureKey;
//# sourceMappingURL=issuer-signature-key.provider.js.map