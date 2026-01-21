"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthorizationServerMetadata = exports.authorizationServerMetadataSchema = exports.AuthorizationServerIssuer = void 0;
const zod_1 = require("zod");
const authorizationServerIssuerSchema = zod_1.z.string().url().brand('AuthorizationServerIssuer');
const AuthorizationServerIssuer = (value) => authorizationServerIssuerSchema.parse(value);
exports.AuthorizationServerIssuer = AuthorizationServerIssuer;
exports.AuthorizationServerIssuer.schema = authorizationServerIssuerSchema;
// https://www.rfc-editor.org/info/rfc8414
// OAuth 2.0 Authorization Server Metadata
exports.authorizationServerMetadataSchema = zod_1.z.object({
    'pre-authorized_grant_anonymous_access_supported': zod_1.z.boolean().optional(),
    issuer: authorizationServerIssuerSchema,
    authorization_endpoint: zod_1.z.string().url(),
    token_endpoint: zod_1.z.string().url(),
    jwks_uri: zod_1.z.string().url().optional(),
    registration_endpoint: zod_1.z.string().url().optional(),
    scopes_supported: zod_1.z.array(zod_1.z.string()).optional(),
    response_types_supported: zod_1.z.array(zod_1.z.string()),
    response_modes_supported: zod_1.z.array(zod_1.z.string()).optional(),
    grant_types_supported: zod_1.z.array(zod_1.z.string()).optional(),
    token_endpoint_auth_methods_supported: zod_1.z.array(zod_1.z.string()).optional(),
    token_endpoint_auth_signing_alg_values_supported: zod_1.z.array(zod_1.z.string()).optional(),
    service_documentation: zod_1.z.string().url().optional(),
    ui_locales_supported: zod_1.z.array(zod_1.z.string()).optional(),
    op_policy_uri: zod_1.z.string().url().optional(),
    op_tos_uri: zod_1.z.string().url().optional(),
    revocation_endpoint: zod_1.z.string().url().optional(),
    revocation_endpoint_auth_methods_supported: zod_1.z.array(zod_1.z.string()).optional(),
    revocation_endpoint_auth_signing_alg_values_supported: zod_1.z.array(zod_1.z.string()).optional(),
    introspection_endpoint: zod_1.z.string().url().optional(),
    introspection_endpoint_auth_methods_supported: zod_1.z.array(zod_1.z.string()).optional(),
    introspection_endpoint_auth_signing_alg_values_supported: zod_1.z.array(zod_1.z.string()).optional(),
    code_challenge_methods_supported: zod_1.z.array(zod_1.z.string()).optional(),
});
const AuthorizationServerMetadata = (value) => exports.authorizationServerMetadataSchema.parse(value);
exports.AuthorizationServerMetadata = AuthorizationServerMetadata;
exports.AuthorizationServerMetadata.schema = exports.authorizationServerMetadataSchema;
//# sourceMappingURL=authorization-server.types.js.map