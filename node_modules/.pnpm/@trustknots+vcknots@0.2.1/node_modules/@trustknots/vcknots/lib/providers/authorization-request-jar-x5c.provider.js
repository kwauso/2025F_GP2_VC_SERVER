"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authzRequestJARX5c = void 0;
const provider_registry_1 = require("./provider.registry");
const errors_1 = require("../errors");
const authzRequestJARX5c = () => {
    return {
        kind: 'authz-request-jar-provider',
        name: 'authorization-request-jar-x5c.provider',
        single: false,
        ...provider_registry_1.withProviderRegistry,
        async generate(verifierId, requestObject, alg, nonce, wallet_nonce) {
            const certificateStore$ = this.providers.get('verifier-certificate-store-provider');
            const certificate = await certificateStore$.fetch(verifierId);
            if (!certificate) {
                throw (0, errors_1.raise)('CERTIFICATE_NOT_FOUND', {
                    message: 'Verifier certificate not found.',
                });
            }
            const jwtHeader = {
                alg,
                typ: 'oauth-authz-req+jwt',
                x5c: certificate,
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
            const supportClientIdSchemes = ['x509_san_dns', 'x509_san_uri'];
            return supportClientIdSchemes.includes(clientIdScheme);
        },
    };
};
exports.authzRequestJARX5c = authzRequestJARX5c;
//# sourceMappingURL=authorization-request-jar-x5c.provider.js.map