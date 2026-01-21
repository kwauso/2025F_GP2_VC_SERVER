"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientIdentifier = exports.Dcql = exports.PresentationExchange = exports.VerifierRequestObjectId = exports.VerifierClientIdScheme = exports.VerifierAuthorizationResponse = exports.VerifierClientId = exports.VerifierMetadata = exports.initializeVerifierFlow = void 0;
const base64url_1 = __importDefault(require("base64url"));
const jwt = __importStar(require("jsonwebtoken"));
const authorization_request_types_1 = require("./authorization-request.types");
const credential_types_1 = require("./credential.types");
const vcknots_error_1 = require("./errors/vcknots.error");
const provider_utils_1 = require("./providers/provider.utils");
const request_object_types_1 = require("./request-object.types");
const signature_key_types_1 = require("./signature-key.types");
const jose_1 = require("jose");
const isPresentationExchange = (query) => typeof query === 'object' &&
    query !== null &&
    ('presentation_definition' in query || 'presentation_definition_uri' in query);
const initializeVerifierFlow = (context) => {
    const cnonce$ = context.providers.get('cnonce-provider');
    const nonceStore$ = context.providers.get('cnonce-store-provider');
    const query$ = context.providers.get('credential-query-provider');
    const verifierMetadata$ = context.providers.get('verifier-metadata-store-provider');
    const credential$ = context.providers.get('credential-provider');
    const jwtSignature$ = context.providers.get('jwt-signature-provider');
    const holderBinding$ = context.providers.get('holder-binding-provider');
    const did$ = context.providers.get('did-provider');
    const key$ = context.providers.get('verifier-signature-key-provider');
    const keyStore$ = context.providers.get('verifier-signature-key-store-provider');
    const requestObjectId$ = context.providers.get('request-object-id-provider');
    const requestObjectStore$ = context.providers.get('request-object-store-provider');
    const authzRequestJAR$ = context.providers.get('authz-request-jar-provider');
    const certificateStore$ = context.providers.get('verifier-certificate-store-provider');
    const certificate$ = context.providers.get('certificate-provider');
    const transactionData$ = context.providers.get('transaction-data-provider');
    return {
        async findVerifierCertificate(id) {
            return certificateStore$.fetch(id);
        },
        async createVerifierMetadata(verifierId, metadata, options) {
            const current = await verifierMetadata$.fetch(verifierId);
            if (current) {
                throw (0, vcknots_error_1.err)('DUPLICATE_VERIFIER', {
                    message: `verifier ${verifierId} is already registered.`,
                });
            }
            const verifierMetadata = metadata;
            if (!options) {
                // create new key pair (not support x509)
                const alg = metadata.authorization_signed_response_alg ?? 'ES256';
                const provider = (0, provider_utils_1.selectProvider)(key$, alg);
                const keyPairs = await provider.generate();
                // support key Pairs format jwk
                keyStore$.save(verifierId, [{ ...keyPairs, format: 'jwk', declaredAlg: alg }]);
                verifierMetadata.jwks = { keys: [keyPairs.publicKey] };
                verifierMetadata.authorization_signed_response_alg = alg;
            }
            else if ('publicKey' in options && options.publicKey !== undefined) {
                // use provided key pair (not support x509)
                if (!options.alg) {
                    throw (0, vcknots_error_1.err)('INTERNAL_SERVER_ERROR', {
                        message: 'alg is required in the provided publicKey.',
                    });
                }
                keyStore$.save(verifierId, [
                    {
                        format: options.format,
                        declaredAlg: options.alg,
                        kid: options.kid,
                        publicKey: options.publicKey,
                        privateKey: options.privateKey,
                    },
                ]);
                if (options.format === 'jwk' && typeof options.publicKey !== 'string') {
                    verifierMetadata.jwks = { keys: [options.publicKey] };
                    verifierMetadata.authorization_signed_response_alg = options.alg;
                }
                else if (options.format === 'pem' && typeof options.publicKey === 'string') {
                    const key = await (0, jose_1.importSPKI)(options.publicKey, options.alg);
                    const jwk = await (0, jose_1.exportJWK)(key);
                    verifierMetadata.jwks = { keys: [{ ...jwk }] };
                    verifierMetadata.authorization_signed_response_alg = options.alg;
                }
            }
            else if ('certificate' in options && options.certificate !== undefined) {
                // use provided key pair and x509 certificate
                // password protected private key is not supported
                if (!options.alg) {
                    throw (0, vcknots_error_1.err)('INTERNAL_SERVER_ERROR', {
                        message: 'alg is required in the provided privateKey.',
                    });
                }
                if (typeof options.certificate === 'string') {
                    options.certificate = [options.certificate];
                }
                const certificates = (0, signature_key_types_1.Certificate)(options.certificate);
                const certValid = await certificate$.validate(certificates);
                if (!certValid) {
                    throw (0, vcknots_error_1.err)('INVALID_CERTIFICATE', {
                        message: 'The provided certificate is not valid.',
                    });
                }
                certificateStore$.save(verifierId, certificates);
                const certificate = certificates[0];
                const publicKey = await certificate$.getPublicKey(certificate);
                keyStore$.save(verifierId, [
                    {
                        format: options.format,
                        declaredAlg: options.alg,
                        kid: options.kid,
                        publicKey: publicKey,
                        privateKey: options.privateKey,
                    },
                ]);
                const key = await (0, jose_1.importSPKI)(publicKey, options.alg);
                const jwk = await (0, jose_1.exportJWK)(key);
                verifierMetadata.jwks = { keys: [{ ...jwk }] };
                verifierMetadata.authorization_signed_response_alg = options.alg;
            }
            await verifierMetadata$.save(verifierId, verifierMetadata);
        },
        async createAuthzRequest(verifierId, response_type, client_id, response_mode, query, isRequestUri, options) {
            const client_id_scheme = client_id.split(':')[0];
            const authzRequestJAR = (0, provider_utils_1.selectProvider)(authzRequestJAR$, client_id_scheme);
            if (!authzRequestJAR) {
                throw (0, vcknots_error_1.err)('UNSUPPORTED_CLIENT_ID_SCHEME', {
                    message: 'client_id_scheme is not supported.',
                });
            }
            if (client_id_scheme === 'x509_san_dns' || client_id_scheme === 'x509_san_uri') {
                const certificate = await certificateStore$.fetch(verifierId);
                if (!certificate) {
                    throw (0, vcknots_error_1.err)('CERTIFICATE_NOT_FOUND', {
                        message: 'verifier certificate is not found.',
                    });
                }
            }
            const metadata = (await verifierMetadata$.fetch(verifierId)) ?? (0, vcknots_error_1.raise)('VERIFIER_NOT_FOUND');
            const args = isPresentationExchange(query)
                ? {
                    kind: 'presentation-exchange',
                    query: query,
                }
                : { kind: 'dcql', query: query };
            const parsedQuery = await (0, provider_utils_1.selectProvider)(query$, args.kind).generate(args);
            const transaction_data = [];
            const credentialIds = [];
            let isDcSDJwtRequested = false;
            // Validate: Metadata supports format
            const vpFormats = Object.keys(metadata.vp_formats);
            if (isPresentationExchange(parsedQuery)) {
                if (parsedQuery.presentation_definition) {
                    const input_descriptors = parsedQuery.presentation_definition.input_descriptors;
                    if (input_descriptors) {
                        for (const descriptor of input_descriptors) {
                            if (descriptor.format) {
                                for (const format of Object.keys(descriptor.format)) {
                                    if (!vpFormats.includes(format)) {
                                        throw (0, vcknots_error_1.err)('VERIFIER_VP_FORMATS_NOT_SUPPORTED', {
                                            message: `The vp_format ${format} is not supported by the verifier.`,
                                        });
                                    }
                                    if (format === 'dc+sd-jwt') {
                                        credentialIds.push(descriptor.id);
                                        isDcSDJwtRequested = true;
                                    }
                                }
                            }
                        }
                        if (isDcSDJwtRequested && options.transaction_data) {
                            transaction_data.push(transactionData$.generate(options.transaction_data.type, credentialIds));
                        }
                    }
                }
            }
            else if (parsedQuery.dcql_query) {
                const credentials = parsedQuery.dcql_query.credentials;
                console.log('credentials:', credentials);
                if (credentials) {
                    for (const credential of credentials) {
                        if (credential.format) {
                            if (!vpFormats.includes(credential.format)) {
                                throw (0, vcknots_error_1.err)('VERIFIER_VP_FORMATS_NOT_SUPPORTED', {
                                    message: `The vp_format ${credential.format} is not supported by the verifier.`,
                                });
                            }
                            if (credential.format === 'dc+sd-jwt') {
                                isDcSDJwtRequested = true;
                                credentialIds.push(credential.id);
                            }
                        }
                    }
                    if (isDcSDJwtRequested && options.transaction_data) {
                        transaction_data.push(transactionData$.generate(options.transaction_data.type, credentialIds));
                    }
                }
            }
            const responseUri = options.response_uri ?? `${verifierId}/post`;
            // when using request_uri
            if (isRequestUri ?? true) {
                if (!options.base_url) {
                    throw (0, vcknots_error_1.err)('INVALID_REQUEST', {
                        message: 'base_url is required when is_request_uri is true',
                    });
                }
                // create RequestObjectId
                const requestObjectId = await requestObjectId$.generate();
                // create RequestObjectを作成(generate iat and nonce when creating the JAR)
                const requestObject = (0, request_object_types_1.RequestObject)({
                    response_type: response_type,
                    client_id: client_id,
                    scope: options.scope,
                    state: options.state,
                    response_uri: responseUri,
                    iss: verifierId,
                    aud: 'https://self-issued.me/v2',
                    client_metadata: metadata,
                    response_mode: response_mode || 'direct_post',
                    ...parsedQuery,
                    ...(transaction_data.length > 0 ? { transaction_data } : {}),
                });
                await requestObjectStore$.save(requestObjectId, requestObject);
                return (0, authorization_request_types_1.AuthorizationRequest)({
                    client_id: client_id,
                    request_uri: options.request_uri
                        ? `${options.request_uri}/${encodeURIComponent(requestObjectId)}`
                        : `${options.base_url}/request.jwt/${encodeURIComponent(requestObjectId)}`,
                });
            }
            const nonce = await cnonce$.generate();
            await nonceStore$.save(nonce);
            return (0, authorization_request_types_1.AuthorizationRequest)({
                client_id: client_id,
                response_uri: responseUri,
                response_type: response_type,
                response_mode: response_mode || 'direct_post',
                client_id_scheme: client_id_scheme,
                client_metadata: metadata,
                nonce,
                ...parsedQuery,
                ...(transaction_data.length > 0 ? { transaction_data } : {}),
            });
        },
        async findRequestObject(verifierId, objectId) {
            const metadata = (await verifierMetadata$.fetch(verifierId)) ?? (0, vcknots_error_1.raise)('VERIFIER_NOT_FOUND');
            const keyAlg = metadata.authorization_signed_response_alg ?? 'ES256';
            const requestObject = await requestObjectStore$.fetch(objectId);
            if (!requestObject) {
                throw (0, vcknots_error_1.raise)('REQUEST_OBJECT_NOT_FOUND', {
                    message: 'Request object is not found.',
                });
            }
            const nonce = await cnonce$.generate();
            await nonceStore$.save(nonce);
            const clientId = requestObject.client_id;
            const client_id_scheme = clientId.split(':')[0];
            const authzRequestJAR = (0, provider_utils_1.selectProvider)(authzRequestJAR$, client_id_scheme);
            if (!authzRequestJAR) {
                throw (0, vcknots_error_1.raise)('PROVIDER_NOT_FOUND', {
                    message: 'Authorization request JAR provider is not found.',
                });
            }
            // wallet_nonce is not supported
            const walletNonce = undefined;
            const { header, payload } = await authzRequestJAR.generate(verifierId, requestObject, keyAlg, nonce, walletNonce);
            const keyProvider = (0, provider_utils_1.selectProvider)(key$, keyAlg);
            if (!keyProvider) {
                throw (0, vcknots_error_1.raise)('AUTHZ_VERIFIER_KEY_NOT_FOUND', {
                    message: `Verifier signature key provider for ${keyAlg} is not found.`,
                });
            }
            const signature = await keyProvider.sign(verifierId, keyAlg, payload, header);
            if (!signature) {
                throw (0, vcknots_error_1.err)('INTERNAL_SERVER_ERROR', {
                    message: 'Failed to sign the request object.',
                });
            }
            await requestObjectStore$.delete(objectId);
            const encode = (x) => base64url_1.default.encode(JSON.stringify(x));
            return `${encode(header)}.${encode(payload)}.${signature}`;
        },
        async verifyPresentations(id, response) {
            const verifier = await verifierMetadata$.fetch(id);
            if (!verifier) {
                throw (0, vcknots_error_1.raise)('VERIFIER_NOT_FOUND', {
                    message: 'verifier is not found.',
                });
            }
            const vpToken = Array.isArray(response.vp_token) ? response.vp_token : [response.vp_token];
            if (!Array.isArray(vpToken) || vpToken.length !== 1) {
                throw (0, vcknots_error_1.err)('UNSUPPORTED_VP_TOKEN', {
                    message: 'Submitting multiple verifiable presentations are not supported yet',
                });
            }
            if (typeof vpToken[0] !== 'string') {
                throw (0, vcknots_error_1.err)('UNSUPPORTED_VP_TOKEN', {
                    message: 'Bare object vp_token is not supported yet',
                });
            }
            // TODO: review where the processing is located
            const credentials = [];
            const decodedVps = [];
            for (const token of vpToken) {
                if (typeof token === 'string') {
                    const decoded = jwt.decode(token, { complete: true });
                    if (!decoded) {
                        throw (0, vcknots_error_1.err)('INVALID_VP_TOKEN', {
                            message: `Invalid vp_token: ${vpToken}`,
                        });
                    }
                    decodedVps.push(decoded);
                    const payload = typeof decoded.payload === 'string' ? JSON.parse(decoded.payload) : decoded.payload;
                    const nonce = payload.nonce;
                    const nonceValid = await nonceStore$.validate(nonce);
                    if (!nonceValid) {
                        throw (0, vcknots_error_1.err)('INVALID_NONCE', {
                            message: 'nonce is not valid.',
                        });
                    }
                    await nonceStore$.revoke(nonce);
                    const vc = payload.vp.verifiableCredential;
                    if (Array.isArray(vc)) {
                        for (const token of vc) {
                            if (typeof token === 'string') {
                                const parts = token.split('.');
                                const payload = parts[1];
                                const decoded = JSON.parse(base64url_1.default.decode(payload));
                                const credential = decoded.vc ? decoded.vc : decoded;
                                if ((0, credential_types_1.parseVerifiableCredentialBase)(credential)) {
                                    credentials.push([credential, token]);
                                }
                            }
                            else {
                                throw (0, vcknots_error_1.err)('ILLEGAL_ARGUMENT', {
                                    message: 'VC represented as object is not supported.',
                                });
                            }
                        }
                    }
                }
                else if (typeof token === 'object' && token !== null) {
                    throw (0, vcknots_error_1.err)('UNSUPPORTED_VP_TOKEN', {
                        message: 'Bare object vp_token is not supported yet',
                    });
                }
            }
            if (!Array.isArray(credentials) || credentials.length === 0) {
                throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL', {
                    message: 'No credentials is included',
                });
            }
            const [credential, token] = credentials[0];
            const issuer = credential.issuer;
            const vcValid = await credential$.verify(token, issuer, response.presentation_submission);
            if (!vcValid) {
                throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL', {
                    message: 'credential is not valid.',
                });
            }
            const decoded = decodedVps[0];
            if (!decoded.header.kid) {
                throw (0, vcknots_error_1.err)('INVALID_VP_TOKEN', {
                    message: `Missing key id in the header: ${JSON.stringify(decoded.header)}`,
                });
            }
            const kid = decoded.header.kid;
            const didSplit = kid.split(':');
            if (didSplit.length < 3 || didSplit[0] !== 'did') {
                throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                    message: `Invalid DID format: ${kid}`,
                });
            }
            const didDoc = await (0, provider_utils_1.selectProvider)(did$, didSplit[1]).resolveDid(kid);
            if (!didDoc || !didDoc.verificationMethod) {
                throw (0, vcknots_error_1.err)('INVALID_VP_TOKEN', {
                    message: `Cannot resolve DID: ${decoded.header.kid}`,
                });
            }
            if (!didDoc.id.startsWith('did:key:')) {
                throw (0, vcknots_error_1.err)('INVALID_VP_TOKEN', {
                    message: `Unsupported DID method: ${didDoc.id}`,
                });
            }
            const vm = didDoc.verificationMethod.find(
            // FIXME: this is a hacky way to find the verification method and only works for did:key
            (it) => it.id.startsWith(`${decoded.header.kid}`));
            if (!vm || !vm.publicKeyJwk) {
                throw (0, vcknots_error_1.err)('INVALID_VP_TOKEN', {
                    message: `Cannot find verification method: ${decoded.header.kid}`,
                });
            }
            const publicKey = vm.publicKeyJwk;
            const JwtValid = await jwtSignature$.verify(vpToken[0], publicKey);
            if (!JwtValid) {
                throw (0, vcknots_error_1.err)('INVALID_PROOF', {
                    message: 'jwt is not valid.',
                });
            }
            const holderBindingValid = await holderBinding$.verify(credentials.map(([it]) => it), publicKey);
            if (!holderBindingValid) {
                throw (0, vcknots_error_1.err)('HOLDER_BINDING_FAILED', {
                    message: 'Holder binding verification failed.',
                });
            }
            return;
        },
    };
};
exports.initializeVerifierFlow = initializeVerifierFlow;
var verifier_metadata_types_1 = require("./verifier-metadata.types");
Object.defineProperty(exports, "VerifierMetadata", { enumerable: true, get: function () { return verifier_metadata_types_1.VerifierMetadata; } });
var client_id_types_1 = require("./client-id.types");
Object.defineProperty(exports, "VerifierClientId", { enumerable: true, get: function () { return client_id_types_1.ClientId; } });
var authorization_response_types_1 = require("./authorization-response.types");
Object.defineProperty(exports, "VerifierAuthorizationResponse", { enumerable: true, get: function () { return authorization_response_types_1.AuthorizationResponse; } });
var client_id_scheme_types_1 = require("./client-id-scheme.types");
Object.defineProperty(exports, "VerifierClientIdScheme", { enumerable: true, get: function () { return client_id_scheme_types_1.ClientIdScheme; } });
var request_object_id_types_1 = require("./request-object-id.types");
Object.defineProperty(exports, "VerifierRequestObjectId", { enumerable: true, get: function () { return request_object_id_types_1.RequestObjectId; } });
var presentation_exchange_types_1 = require("./presentation-exchange.types");
Object.defineProperty(exports, "PresentationExchange", { enumerable: true, get: function () { return presentation_exchange_types_1.PresentationExchange; } });
var dcql_type_1 = require("./dcql.type");
Object.defineProperty(exports, "Dcql", { enumerable: true, get: function () { return dcql_type_1.Dcql; } });
var client_id_scheme_types_2 = require("./client-id-scheme.types");
Object.defineProperty(exports, "ClientIdentifier", { enumerable: true, get: function () { return client_id_scheme_types_2.ClientIdentifier; } });
//# sourceMappingURL=verifier.flows.js.map