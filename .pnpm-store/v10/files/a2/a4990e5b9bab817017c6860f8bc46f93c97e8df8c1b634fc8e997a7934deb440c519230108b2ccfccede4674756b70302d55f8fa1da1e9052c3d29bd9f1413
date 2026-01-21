"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authzRequestJARKid = void 0;
const errors_1 = require("../errors");
const provider_registry_1 = require("./provider.registry");
const jose_1 = require("jose");
const authzRequestJARKid = () => {
    return {
        kind: 'authz-request-jar-provider',
        name: 'default-authz-request-jar-provider',
        single: false,
        ...provider_registry_1.withProviderRegistry,
        async generate(verifierId, requestObject, alg, nonce, wallet_nonce) {
            const keyStore$ = this.providers.get('verifier-signature-key-store-provider');
            const verifierPubKey = await keyStore$.fetch(verifierId, alg);
            if (!verifierPubKey) {
                throw (0, errors_1.raise)('AUTHZ_VERIFIER_KEY_NOT_FOUND', {
                    message: 'Verifier key not found.',
                });
            }
            const jwk = await (0, jose_1.exportJWK)(verifierPubKey);
            const publicKeyId = await (0, jose_1.calculateJwkThumbprint)(jwk);
            const jwtHeader = {
                alg,
                typ: 'oauth-authz-req+jwt',
                kid: publicKeyId,
            };
            const jwtPayload = {
                ...requestObject,
                iat: Math.floor(Date.now() / 1000),
            };
            if (nonce) {
                jwtPayload.nonce = nonce;
            }
            // https://openid.net/specs/openid-4-verifiable-presentations-1_0-24.html#section-5.11
            if (wallet_nonce) {
                jwtPayload.wallet_nonce = wallet_nonce;
            }
            return {
                header: jwtHeader,
                payload: jwtPayload,
            };
        },
        canHandle(clientIdScheme) {
            return clientIdScheme === 'redirect_uri';
        },
    };
};
exports.authzRequestJARKid = authzRequestJARKid;
//# sourceMappingURL=authorization-request-jar-kid.provider.js.map