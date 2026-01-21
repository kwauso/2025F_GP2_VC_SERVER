"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withProviderRegistry = exports.initializeProviderRegistry = void 0;
const vcknots_error_1 = require("../errors/vcknots.error");
const access_token_provider_1 = require("./access-token.provider");
const authorization_request_jar_kid_provider_1 = require("./authorization-request-jar-kid.provider");
const authorization_request_jar_x5c_provider_1 = require("./authorization-request-jar-x5c.provider");
const authz_signature_key_provider_1 = require("./authz-signature-key.provider");
const cnonce_provider_1 = require("./cnonce.provider");
const credential_offer_provider_1 = require("./credential-offer.provider");
const credential_proof_jwt_provider_1 = require("./credential-proof-jwt.provider");
const credential_provider_1 = require("./credential.provider");
const dcql_provider_1 = require("./dcql.provider");
const did_key_provider_1 = require("./did-key.provider");
const holder_binding_provider_1 = require("./holder-binding.provider");
const in_memory_request_object_store_provider_1 = require("./in-memory/in-memory-request-object-store.provider");
const in_memory_provider_1 = require("./in-memory/in-memory.provider");
const issue_credential_jwt_vc_json_provider_1 = require("./issue-credential-jwt-vc-json.provider");
const issuer_signature_key_provider_1 = require("./issuer-signature-key.provider");
const jwt_signature_provider_1 = require("./jwt-signature.provider");
const pre_authorized_code_provider_1 = require("./pre-authorized-code.provider");
const presentation_exchange_provider_1 = require("./presentation-exchange.provider");
const request_object_id_provider_1 = require("./request-object-id.provider");
const verifier_signature_key_provider_1 = require("./verifier-signature-key.provider");
const certificate_provider_1 = require("./certificate.provider");
const transaction_data_provider_1 = require("./transaction-data.provider");
const initializeDefaultProviders = (_options) => [
    (0, in_memory_provider_1.inMemory)(),
    (0, credential_offer_provider_1.credentialOffer)(),
    (0, cnonce_provider_1.cnonce)(),
    (0, access_token_provider_1.accessToken)(),
    (0, pre_authorized_code_provider_1.preAuthorizedCode)(),
    (0, issuer_signature_key_provider_1.issuerSignatureKey)(),
    (0, authz_signature_key_provider_1.authzSignatureKey)(),
    (0, issue_credential_jwt_vc_json_provider_1.issueCredentialJwt)(),
    (0, did_key_provider_1.did)(),
    (0, presentation_exchange_provider_1.presentationExchange)(),
    (0, dcql_provider_1.dcql)(),
    (0, credential_proof_jwt_provider_1.credentialProofJWT)(),
    (0, credential_provider_1.credential)(),
    (0, jwt_signature_provider_1.jwtSignature)(),
    (0, holder_binding_provider_1.holderBinding)(),
    (0, verifier_signature_key_provider_1.verifierSignatureKey)(),
    (0, request_object_id_provider_1.requestObjectId)(),
    (0, in_memory_request_object_store_provider_1.inMemoryRequestObjectStore)(),
    (0, authorization_request_jar_kid_provider_1.authzRequestJARKid)(),
    (0, authorization_request_jar_x5c_provider_1.authzRequestJARX5c)(),
    (0, certificate_provider_1.certificate)(),
    (0, transaction_data_provider_1.transactionData)(),
];
const initializeProviderRegistry = (options, extensions) => {
    const defaultProviders = initializeDefaultProviders(options);
    const toProviderArray = (acc, provider) => provider.single
        ? acc.filter((it) => it.kind !== provider.kind).concat([provider])
        : acc.concat([provider]);
    const toProviderMap = (acc, provider) => {
        const kind = provider.kind;
        if (provider.single) {
            // biome-ignore lint/suspicious/noExplicitAny: FIXME
            acc[kind] = provider;
        }
        else {
            const current = acc[provider.kind];
            acc[kind] = current
                ? // biome-ignore lint/suspicious/noExplicitAny: FIXME
                    [provider, ...current]
                : // biome-ignore lint/suspicious/noExplicitAny: FIXME
                    [provider];
        }
        return acc;
    };
    const providers = (options?.providers?.flat() ?? [])
        .reduce(toProviderArray, [...defaultProviders.flat()])
        .reduce(toProviderMap, {});
    return {
        get(kind) {
            const provider = providers[kind] ?? (0, vcknots_error_1.raise)('PROVIDER_NOT_FOUND', { message: kind });
            for (const it of Array.isArray(provider) ? provider : [provider]) {
                if ('providers' in it) {
                    it.providers = this;
                }
            }
            if (!extensions)
                return provider;
            if (Array.isArray(provider)) {
                return provider.map((it) => extensions.weave(it));
            }
            return extensions.weave(provider);
        },
        select(kind, value) {
            const multiples = this.get(kind);
            const candidates = Array.isArray(multiples) ? multiples : [multiples];
            const provider = candidates.find((it) => it.canHandle(value)) ??
                (0, vcknots_error_1.raise)('PROVIDER_NOT_FOUND', { message: `No provider found which can handle: ${value}` });
            return provider;
        },
    };
};
exports.initializeProviderRegistry = initializeProviderRegistry;
exports.withProviderRegistry = {
    providers: {
        get: () => (0, vcknots_error_1.raise)('ILLEGAL_STATE'),
        select: () => (0, vcknots_error_1.raise)('ILLEGAL_STATE'),
    },
};
//# sourceMappingURL=provider.registry.js.map