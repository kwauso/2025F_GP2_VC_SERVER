"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthzTokenRequest = exports.AuthorizationServerMetadata = exports.AuthorizationServerIssuer = exports.initializeAuthzFlow = void 0;
const base64url_1 = __importDefault(require("base64url"));
const jose_1 = require("jose");
const authorization_server_types_1 = require("./authorization-server.types");
const vcknots_error_1 = require("./errors/vcknots.error");
const provider_utils_1 = require("./providers/provider.utils");
const token_request_types_1 = require("./token-request.types");
const initializeAuthzFlow = (context) => {
    const authz$ = context.providers.get('authz-server-metadata-store-provider');
    const codeStore$ = context.providers.get('pre-authorized-code-store-provider');
    const cnonce$ = context.providers.get('cnonce-provider');
    const cnonceStore$ = context.providers.get('cnonce-store-provider');
    const accessToken$ = context.providers.get('access-token-provider');
    const authzKey$ = context.providers.get('authz-signature-key-store-provider');
    const authzSignatureKey$ = context.providers.get('authz-signature-key-provider');
    return {
        async findAuthzServerMetadata(issuer) {
            return await authz$.fetch(issuer);
        },
        async createAuthzServerMetadata(metadata, options) {
            const privateKeyAlg = options?.alg ?? 'ES256';
            const provider = (0, provider_utils_1.selectProvider)(authzSignatureKey$, privateKeyAlg);
            const key = await provider.generate();
            const current = await authz$.fetch(metadata.issuer);
            if (current) {
                throw (0, vcknots_error_1.err)('DUPLICATE_AUTHZ_SERVER', {
                    message: `issuer ${metadata.issuer} is already registered.`,
                });
            }
            await authzKey$.save(metadata.issuer, key);
            await authz$.save(metadata);
        },
        async createAccessToken(authz, tokenRequest, options) {
            switch (tokenRequest.grant_type) {
                case 'urn:ietf:params:oauth:grant-type:pre-authorized_code': {
                    const option = options;
                    // Check pre-code validity
                    const isValid = await codeStore$.validate(tokenRequest['pre-authorized_code']);
                    if (!isValid) {
                        throw (0, vcknots_error_1.err)('PRE_AUTHORIZED_CODE_NOT_FOUND', {
                            message: 'The provided pre-authorized code is invalid.',
                        });
                    }
                    // delete code from store
                    await codeStore$.delete(tokenRequest['pre-authorized_code']);
                    // TODO: if ix_code is provided, it should be validated
                    // Fetch private key
                    const keyPaire = await authzKey$.fetch(authz);
                    if (!keyPaire) {
                        throw (0, vcknots_error_1.err)('INVALID_REQUEST', {
                            message: `Authorization server key for ${authz} not found.`,
                        });
                    }
                    const privateKey = keyPaire.privateKey;
                    if (!privateKey) {
                        throw (0, vcknots_error_1.err)('INVALID_REQUEST', {
                            message: 'Authorization server private key not found.',
                        });
                    }
                    const privateKeyAlg = privateKey.alg ?? null;
                    if (!privateKeyAlg || typeof privateKeyAlg !== 'string') {
                        throw (0, vcknots_error_1.err)('INVALID_REQUEST', {
                            message: 'Authorization server private key algorithm is not specified.',
                        });
                    }
                    // Authz access token (data)
                    // for JWK privateKey
                    const jwtHeader = {
                        alg: privateKeyAlg,
                        typ: 'JWT',
                    };
                    const jwtPayload = await accessToken$.createTokenPayload(authz, tokenRequest['pre-authorized_code']);
                    // sign with issuer private key
                    const provider = (0, provider_utils_1.selectProvider)(authzSignatureKey$, privateKeyAlg);
                    const signature = await provider.sign(privateKey, privateKeyAlg, jwtPayload, jwtHeader);
                    if (!signature) {
                        throw (0, vcknots_error_1.err)('INTERNAL_SERVER_ERROR', {
                            message: 'Cannot sign access token.',
                        });
                    }
                    // format JWT components
                    const encode = (x) => base64url_1.default.encode(JSON.stringify(x));
                    // Create cnonce
                    const cnonce = await cnonce$.generate();
                    await cnonceStore$.save(cnonce);
                    // Create Token Response
                    return {
                        access_token: `${encode(jwtHeader)}.${encode(jwtPayload)}.${signature}`, // TODO: Implement access token generation
                        token_type: 'bearer',
                        expires_in: option?.ttlSec ?? 86400,
                        c_nonce: cnonce,
                        c_nonce_expires_in: option?.c_nonce_expire_in ?? 60 * 5 * 1000, // 5 minutes
                    };
                }
                case 'authorization_code': {
                    // TODO: Implement authorization code flow
                    throw (0, vcknots_error_1.err)('FEATURE_NOT_IMPLEMENTED_YET', {
                        message: 'Authorization code flow is not supported.',
                    });
                }
                default: {
                    throw (0, vcknots_error_1.err)('INVALID_REQUEST', {
                        message: `Unsupported grant type: ${tokenRequest.grant_type}`,
                    });
                }
            }
        },
        async verifyAccessToken(authz, accessToken) {
            // TODO:  AccessToken Support (self-contained, Token Introspection) — prioritize self-contained.
            // self-contained check
            const [jwtHeader, jwtPayload, jwtSignature] = accessToken.split('.');
            if (!jwtHeader || !jwtPayload || !jwtSignature) {
                throw (0, vcknots_error_1.err)('INVALID_ACCESS_TOKEN', {
                    message: 'Access token is not a valid JWT.',
                });
            }
            const decodedHeader = JSON.parse(base64url_1.default.decode(jwtHeader));
            const decodedPayload = JSON.parse(base64url_1.default.decode(jwtPayload));
            // TODO: Need to consider whether to use Provider
            const authzIssuer = (0, authorization_server_types_1.AuthorizationServerIssuer)(decodedPayload.iss);
            if (authzIssuer !== authz) {
                throw (0, vcknots_error_1.err)('INVALID_ACCESS_TOKEN', {
                    message: `Access token issuer ${authzIssuer} does not match the expected issuer ${authz}.`,
                });
            }
            const keyPair = await authzKey$.fetch(authzIssuer);
            if (!keyPair) {
                throw (0, vcknots_error_1.err)('AUTHZ_ISSUER_KEY_NOT_FOUND', {
                    message: `Authorization server key for ${authzIssuer} not found.`,
                });
            }
            const [canHandle] = authzSignatureKey$.filter((it) => it.canHandle(decodedHeader.alg));
            if (!canHandle) {
                throw (0, vcknots_error_1.err)('PROVIDER_NOT_FOUND', {
                    message: `Signature algorithm ${decodedHeader.alg} is not supported.`,
                });
            }
            if (!keyPair.publicKey) {
                throw (0, vcknots_error_1.err)('AUTHZ_ISSUER_KEY_NOT_FOUND', {
                    message: `Authorization server public key for ${authzIssuer} not found.`,
                });
            }
            const authzJWKS = await (0, jose_1.importJWK)(keyPair.publicKey);
            // Reference: library-dependent implementation
            // const authzJWKS = createRemoteJWKSet(
            //   new URL(`${authz}/.well-known/jwks.json`)
            // )
            try {
                await (0, jose_1.jwtVerify)(accessToken, authzJWKS, decodedPayload);
            }
            catch (error) {
                throw (0, vcknots_error_1.err)('INVALID_ACCESS_TOKEN', {
                    message: 'Access token verification failed.',
                });
            }
            return true;
        },
    };
};
exports.initializeAuthzFlow = initializeAuthzFlow;
var authorization_server_types_2 = require("./authorization-server.types");
Object.defineProperty(exports, "AuthorizationServerIssuer", { enumerable: true, get: function () { return authorization_server_types_2.AuthorizationServerIssuer; } });
Object.defineProperty(exports, "AuthorizationServerMetadata", { enumerable: true, get: function () { return authorization_server_types_2.AuthorizationServerMetadata; } });
var token_request_types_2 = require("./token-request.types");
Object.defineProperty(exports, "AuthzTokenRequest", { enumerable: true, get: function () { return token_request_types_2.TokenRequest; } });
//# sourceMappingURL=authz.flows.js.map