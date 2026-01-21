"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialRequest = exports.issueCredentialJwt = exports.CredentialConfigurationId = exports.CredentialIssuerMetadata = exports.CredentialIssuer = exports.initializeIssuerFlow = void 0;
const jose_1 = require("jose");
const cnonce_types_1 = require("./cnonce.types");
const credential_request_types_1 = require("./credential-request.types");
const vcknots_error_1 = require("./errors/vcknots.error");
const provider_utils_1 = require("./providers/provider.utils");
const initializeIssuerFlow = (context) => {
    const metadataStore$ = context.providers.get('issuer-metadata-store-provider');
    const auth$ = context.providers.get('pre-authorized-code-provider');
    const offer$ = context.providers.get('credential-offer-provider');
    const codeStore$ = context.providers.get('pre-authorized-code-store-provider');
    const issueCredential$ = context.providers.get('issue-credential-provider');
    const cnonce$ = context.providers.get('cnonce-provider');
    const cnonceStore$ = context.providers.get('cnonce-store-provider');
    const keyStore$ = context.providers.get('issuer-signature-key-store-provider');
    const key$ = context.providers.get('issuer-signature-key-provider');
    const credentialProof$ = context.providers.get('credential-proof-provider');
    return {
        async findIssuerMetadata(id) {
            const metadata = await metadataStore$.fetch(id);
            return metadata;
        },
        async findJwtVcIssuerMetadata(id) {
            const metadata = await metadataStore$.fetch(id);
            if (!metadata) {
                return null;
            }
            const jwtVcIssuerMetadata = {
                issuer: metadata.credential_issuer,
            };
            const issuerKeys = await keyStore$.fetch(id);
            if (issuerKeys && issuerKeys.length > 0) {
                jwtVcIssuerMetadata.jwks = {
                    keys: issuerKeys.map((keypair) => {
                        const { publicKey } = keypair;
                        return publicKey;
                    }),
                };
            }
            return jwtVcIssuerMetadata;
        },
        async createIssuerMetadata(issuer) {
            const current = await metadataStore$.fetch(issuer.credential_issuer);
            if (current) {
                throw (0, vcknots_error_1.err)('DUPLICATE_ISSUER', {
                    message: `issuer ${issuer.credential_issuer} is already registered.`,
                });
            }
            const algs = Array.from(Object.values(issuer.credential_configurations_supported ?? {})
                .flatMap((it) => it.credential_signing_alg_values_supported ?? [])
                .reduce((acc, it) => {
                acc.add(it);
                return acc;
            }, new Set()));
            const pairs = await Promise.all(algs.map(async (alg) => {
                const provider = (0, provider_utils_1.selectProvider)(key$, alg);
                return await provider.generate();
            }));
            await keyStore$.save(issuer.credential_issuer, pairs);
            await metadataStore$.save(issuer);
        },
        async offerCredential(issuer, configurations, options) {
            if (options && !options.usePreAuth) {
                throw (0, vcknots_error_1.err)('FEATURE_NOT_IMPLEMENTED_YET', {
                    message: 'Authorization code flow is not supported.',
                });
            }
            const metadata = (await metadataStore$.fetch(issuer)) ??
                (0, vcknots_error_1.raise)('ISSUER_NOT_FOUND', {
                    message: `Issuer metadata for ${issuer} not found.`,
                });
            for (const configId of configurations) {
                if (metadata.credential_configurations_supported[configId] === undefined) {
                    throw (0, vcknots_error_1.err)('UNSUPPORTED_CREDENTIAL_TYPE', {
                        message: `Credential configuration ${configId} is not supported by issuer ${issuer}.`,
                    });
                }
            }
            const code = await auth$.generate();
            await codeStore$.save(code);
            const offer = await offer$.create(metadata, configurations, {
                usePreAuth: true,
                code,
                ...(options?.txCode && { txCode: options.txCode }),
            });
            return offer;
        },
        async issueCredential(issuer, credentialRequest, options) {
            const metadata = (await metadataStore$.fetch(issuer)) ??
                (0, vcknots_error_1.raise)('ISSUER_NOT_FOUND', {
                    message: `Issuer metadata for ${issuer} not found.`,
                });
            const format = credentialRequest.format;
            if (!format) {
                throw (0, vcknots_error_1.err)('INVALID_REQUEST', {
                    message: 'Credential request format is not specified.',
                });
            }
            const issueCredentialProvider = (0, provider_utils_1.selectProvider)(issueCredential$, format);
            // https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0-ID1.html#name-credential-request-2
            const credentialConfiguration = metadata.credential_configurations_supported;
            if (!credentialConfiguration) {
                throw (0, vcknots_error_1.err)('UNSUPPORTED_CREDENTIAL_TYPE', {
                    message: `No configuration found for: ${credentialRequest.credential_definition.type}`,
                });
            }
            const configuration = Object.values(credentialConfiguration).find((configuration) => {
                const left = new Set(configuration.credential_definition.type);
                const right = new Set(credentialRequest.credential_definition.type);
                return left.size === right.size && [...left].every((it) => right.has(it));
            });
            if (!configuration) {
                throw (0, vcknots_error_1.err)('UNSUPPORTED_CREDENTIAL_TYPE', {
                    message: `No configuration found for: ${credentialRequest.credential_definition.type}`,
                });
            }
            const supports = Object.keys(configuration.proof_types_supported ?? {});
            const proof = credentialRequest.proof;
            if (proof && proof.proof_type !== credential_request_types_1.ProofTypes.JWT) {
                throw (0, vcknots_error_1.err)('UNSUPPORTED_CREDENTIAL_TYPE', {
                    message: `Credential proof type ${proof?.proof_type} is not supported.`,
                });
            }
            if (!proof || !proof.proof_type || !proof[proof.proof_type] || !proof.jwt) {
                throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL_REQUEST', {
                    message: 'No proof object found.',
                });
            }
            if (!supports.includes(proof.proof_type)) {
                throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL_REQUEST', {
                    message: 'Request contain no proofs supported by credential configuration.',
                });
            }
            const proofJwt = proof.jwt;
            const credentialProofProvider = (0, provider_utils_1.selectProvider)(credentialProof$, proof.proof_type);
            const verifyProof = await credentialProofProvider.verifyProof(proofJwt);
            if (!verifyProof) {
                throw (0, vcknots_error_1.err)('INVALID_PROOF', {
                    message: 'Failed to verify Proof.',
                });
            }
            if (!verifyProof.header.kid) {
                throw (0, vcknots_error_1.err)('INVALID_PROOF', {
                    message: 'Unsupported proof header.',
                });
            }
            let nonce = undefined;
            if (options?.cnonce) {
                if (typeof verifyProof.payload.nonce === 'string') {
                    const code = await cnonceStore$.validate((0, cnonce_types_1.Cnonce)(verifyProof.payload.nonce));
                    if (!code) {
                        throw (0, vcknots_error_1.err)('INVALID_PROOF', {
                            message: 'Nonce not found.',
                        });
                    }
                    await cnonceStore$.revoke((0, cnonce_types_1.Cnonce)(verifyProof.payload.nonce));
                    nonce = await cnonce$.generate();
                    await cnonceStore$.save((0, cnonce_types_1.Cnonce)(nonce));
                }
            }
            const verifiableCredential = issueCredentialProvider.createCredential(issuer, configuration, verifyProof, options?.claims);
            const keyAlg = options?.alg ?? 'ES256';
            if (!configuration.credential_signing_alg_values_supported ||
                !configuration.credential_signing_alg_values_supported.includes(keyAlg)) {
                throw (0, vcknots_error_1.err)('UNSUPPORTED_ISSUER_KEY_ALG', {
                    message: 'Unsupported key algorithm.',
                });
            }
            const jwtHeader = {
                alg: keyAlg,
                typ: 'JWT',
            };
            const jwtPayload = {
                vc: verifiableCredential,
                iss: verifiableCredential.issuer,
                sub: verifyProof.header.kid,
            };
            const issuerKeys = await keyStore$.fetch(issuer);
            const keys = issuerKeys.find((keypair) => keypair.privateKey.alg === keyAlg);
            if (!keys) {
                throw (0, vcknots_error_1.err)('AUTHZ_ISSUER_KEY_NOT_FOUND', {
                    message: 'Issuer key not found.',
                });
            }
            const keyProvider = (0, provider_utils_1.selectProvider)(key$, keyAlg);
            const signature = await keyProvider.sign(keys.privateKey, keyAlg, jwtPayload, jwtHeader);
            if (!signature) {
                throw (0, vcknots_error_1.err)('INTERNAL_SERVER_ERROR', {
                    message: 'Cannot sign credentials.',
                });
            }
            const encode = (x) => jose_1.base64url.encode(JSON.stringify(x));
            const credential = `${encode(jwtHeader)}.${encode(jwtPayload)}.${signature}`;
            return {
                credential: credential,
                c_nonce: nonce,
                c_nonce_expires_in: options?.cnonce?.c_nonce_expires_in ?? 86400,
            };
        },
    };
};
exports.initializeIssuerFlow = initializeIssuerFlow;
var credential_issuer_types_1 = require("./credential-issuer.types");
Object.defineProperty(exports, "CredentialIssuer", { enumerable: true, get: function () { return credential_issuer_types_1.CredentialIssuer; } });
Object.defineProperty(exports, "CredentialIssuerMetadata", { enumerable: true, get: function () { return credential_issuer_types_1.CredentialIssuerMetadata; } });
Object.defineProperty(exports, "CredentialConfigurationId", { enumerable: true, get: function () { return credential_issuer_types_1.CredentialConfigurationId; } });
var issue_credential_jwt_vc_json_provider_1 = require("./providers/issue-credential-jwt-vc-json.provider");
Object.defineProperty(exports, "issueCredentialJwt", { enumerable: true, get: function () { return issue_credential_jwt_vc_json_provider_1.issueCredentialJwt; } });
var credential_request_types_2 = require("./credential-request.types");
Object.defineProperty(exports, "CredentialRequest", { enumerable: true, get: function () { return credential_request_types_2.CredentialRequest; } });
//# sourceMappingURL=issuer.flows.js.map