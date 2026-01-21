"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemory = void 0;
const in_memory_authz_metadata_store_provider_1 = require("./in-memory-authz-metadata-store.provider");
const in_memory_authz_signature_key_store_provider_1 = require("./in-memory-authz-signature-key-store.provider");
const in_memory_cnonce_store_provider_1 = require("./in-memory-cnonce-store.provider");
const in_memory_issuer_metadata_store_provider_1 = require("./in-memory-issuer-metadata-store.provider");
const in_memory_issuer_signature_key_store_provider_1 = require("./in-memory-issuer-signature-key-store.provider");
const in_memory_pre_authorized_code_store_provider_1 = require("./in-memory-pre-authorized-code-store.provider");
const in_memory_request_object_store_provider_1 = require("./in-memory-request-object-store.provider");
const in_memory_verifier_certificate_store_provider_1 = require("./in-memory-verifier-certificate-store.provider");
const in_memory_verifier_metadata_store_provider_1 = require("./in-memory-verifier-metadata-store.provider");
const in_memory_verifier_signature_key_store_provider_1 = require("./in-memory-verifier-signature-key-store.provider");
const inMemory = () => {
    return [
        (0, in_memory_issuer_metadata_store_provider_1.inMemoryIssuerMetadataStore)(),
        (0, in_memory_pre_authorized_code_store_provider_1.inMemoryPreAuthorizedCodeStore)(),
        (0, in_memory_verifier_metadata_store_provider_1.inMemoryVerifierMetadataStore)(),
        (0, in_memory_issuer_signature_key_store_provider_1.inMemoryIssuerSignatureKeyStore)(),
        (0, in_memory_authz_metadata_store_provider_1.inMemoryAuthzServerMetadata)(),
        (0, in_memory_authz_signature_key_store_provider_1.inMemoryAuthzSignatureKeyStore)(),
        (0, in_memory_cnonce_store_provider_1.inMemoryCnonceStore)(),
        (0, in_memory_request_object_store_provider_1.inMemoryRequestObjectStore)(),
        (0, in_memory_verifier_signature_key_store_provider_1.inMemoryVerifierSignatureKeyStore)(),
        (0, in_memory_verifier_certificate_store_provider_1.inMemoryVerifierCertificateStore)(),
    ];
};
exports.inMemory = inMemory;
//# sourceMappingURL=in-memory.provider.js.map