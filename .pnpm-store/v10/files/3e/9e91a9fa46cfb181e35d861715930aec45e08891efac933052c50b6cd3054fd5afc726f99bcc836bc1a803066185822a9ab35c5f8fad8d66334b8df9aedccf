"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.credentialProofJWT = void 0;
const jose_1 = require("jose");
const vcknots_error_1 = require("../errors/vcknots.error");
const provider_registry_1 = require("./provider.registry");
const provider_utils_1 = require("./provider.utils");
const credentialProofJWT = (options) => {
    return {
        kind: 'credential-proof-provider',
        name: 'default-credential-proof-jwt-provider',
        single: false,
        ...provider_registry_1.withProviderRegistry,
        async verifyProof(proof) {
            let decoded;
            try {
                decoded = (0, jose_1.decodeJwt)(proof);
            }
            catch (e) {
                throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                    message: `Failed to decode proof JWT: ${e instanceof Error ? e.message : String(e)}`,
                    cause: e,
                });
            }
            if (typeof decoded.payload === 'string') {
                throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                    message: 'Unsupported jwt payload type.',
                });
            }
            const proofJwtHeader = (0, jose_1.decodeProtectedHeader)(proof);
            const proofAlg = proofJwtHeader.alg;
            if (typeof proofAlg !== 'string') {
                throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                    message: 'Unsupported Proof Header alg value.',
                });
            }
            let publicKeyJwk;
            if (proofJwtHeader.kid) {
                const didSplit = proofJwtHeader.kid.split(':');
                if (didSplit.length < 3 || didSplit[0] !== 'did') {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: `Invalid DID format: ${proofJwtHeader.kid}`,
                    });
                }
                const didProvider$ = this.providers.get('did-provider');
                if (!didProvider$ || didProvider$.length === 0) {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: 'No kid or unsupported did type detected.',
                    });
                }
                const didProvider = (0, provider_utils_1.selectProvider)(didProvider$, didSplit[1]);
                const didDoc = await didProvider.resolveDid(proofJwtHeader.kid);
                if (!didDoc || !didDoc.verificationMethod || !didDoc.verificationMethod[0].publicKeyJwk) {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: 'Unsupported did type detected.',
                    });
                }
                publicKeyJwk = didDoc.verificationMethod[0].publicKeyJwk;
            }
            else {
                throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                    message: 'Unsupported Proof Header.',
                });
            }
            const keyJwk = await (0, jose_1.importJWK)(publicKeyJwk, proofAlg);
            const protectedProof = await (0, jose_1.jwtVerify)(proof, keyJwk, {
                algorithms: [proofAlg],
            });
            if (typeof protectedProof.payload.aud !== 'string' ||
                typeof protectedProof.payload.iat !== 'number') {
                throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                    message: 'Unsupported Proof Payload.',
                });
            }
            if (options) {
                if (options.usePreAuth && typeof protectedProof.payload.iss === 'string') {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: 'iss claim must omitted using case Pre-Authorized Code Flow.',
                    });
                }
                if (!options.usePreAuth &&
                    typeof protectedProof.payload.iss === 'string' &&
                    protectedProof.payload.iss !== options.clientId) {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: 'iss claim must the client_id of the Client making the Credential request.',
                    });
                }
                if (protectedProof.payload.aud !== options.credentialIssuer) {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: 'aud claim must be the Credential Issuer Identifier.',
                    });
                }
            }
            const iss = typeof protectedProof.payload.iss === 'string' ? protectedProof.payload.iss : undefined;
            const nonce = typeof protectedProof.payload.nonce === 'string' ? protectedProof.payload.nonce : undefined;
            const proofJwtPayload = {
                iss,
                aud: protectedProof.payload.aud,
                iat: protectedProof.payload.iat,
                nonce,
            };
            return {
                header: {
                    ...proofJwtHeader,
                    alg: proofAlg,
                },
                payload: proofJwtPayload,
            };
        },
        canHandle(proofType) {
            return proofType === 'jwt';
        },
    };
};
exports.credentialProofJWT = credentialProofJWT;
//# sourceMappingURL=credential-proof-jwt.provider.js.map