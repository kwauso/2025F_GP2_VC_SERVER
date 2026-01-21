"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerifierMetadata = exports.verifierMetadataSchema = void 0;
const zod_1 = require("zod");
// https://openid.net/specs/openid-4-verifiable-presentations-1_0-ID2.html#name-verifier-metadata-client-me
// https://www.rfc-editor.org/rfc/rfc7591.html#section-2
exports.verifierMetadataSchema = zod_1.z.object({
    redirect_uris: zod_1.z.array(zod_1.z.string()).optional(),
    token_endpoint_auth_method: zod_1.z
        .enum(['none', 'client_secret_post', 'client_secret_basic'])
        .optional(),
    grant_types: zod_1.z
        .enum([
        'authorization_code',
        'implicit',
        'password',
        'client_credentials',
        'refresh_token',
        'urn:ietf:params:oauth:grant-type:jwt-bearer',
        'urn:ietf:params:oauth:grant-type:saml2-bearer',
    ])
        .optional(),
    client_name: zod_1.z.string().optional(),
    client_uri: zod_1.z.string().optional(),
    logo_uri: zod_1.z.string().optional(),
    scope: zod_1.z.string().optional(),
    contacts: zod_1.z.array(zod_1.z.string()).optional(),
    tos_uri: zod_1.z.string().url().optional(),
    policy_uri: zod_1.z.string().url().optional(),
    jwks_uri: zod_1.z.string().url().optional(),
    jwks: zod_1.z
        .object({
        keys: zod_1.z.array(zod_1.z
            .object({
            e: zod_1.z.string().optional(),
            n: zod_1.z.string().optional(),
            kty: zod_1.z.string().optional(),
            x: zod_1.z.string().optional(),
            y: zod_1.z.string().optional(),
            crv: zod_1.z.string().optional(),
            alg: zod_1.z.string().optional(),
            kid: zod_1.z.string().optional(),
        })
            .and(zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()))
            .optional()),
    })
        .optional(),
    software_id: zod_1.z.string().optional(),
    software_version: zod_1.z.string().optional(),
    response_types: zod_1.z.enum(['code', 'token']).optional(),
    vp_formats: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()),
    client_id_scheme: zod_1.z.enum(['pre-registered', 'redirect_uri', 'entity_id', 'did']).optional(),
    vcknots_description: zod_1.z.string().optional(),
    authorization_signed_response_alg: zod_1.z.string().optional(), // mentioned in OID4VP draft24
    authorization_encrypted_response_alg: zod_1.z.string().optional(), // mentioned in OID4VP draft24
    authorization_encrypted_response_enc: zod_1.z.string().optional(), // mentioned in OID4VP draft24
});
const VerifierMetadata = (value) => exports.verifierMetadataSchema.parse(value);
exports.VerifierMetadata = VerifierMetadata;
exports.VerifierMetadata.schema = exports.verifierMetadataSchema;
//# sourceMappingURL=verifier-metadata.types.js.map