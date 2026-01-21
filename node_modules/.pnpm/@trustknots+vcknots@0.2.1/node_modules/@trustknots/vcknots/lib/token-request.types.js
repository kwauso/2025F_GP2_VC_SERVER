"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenResponse = exports.TokenRequest = exports.TokenRequestPreAuthorizedCode = exports.TokenRequestAuthorizationCode = exports.GrantType = void 0;
const zod_1 = require("zod");
const pre_authorized_code_types_1 = require("./pre-authorized-code.types");
var GrantType;
(function (GrantType) {
    GrantType["PreAuthorizedCode"] = "urn:ietf:params:oauth:grant-type:pre-authorized_code";
    GrantType["AuthorizationCode"] = "authorization_code";
})(GrantType || (exports.GrantType = GrantType = {}));
const preAuthorizedCodeTokenRequestSchema = zod_1.z.object({
    grant_type: zod_1.z.literal(GrantType.PreAuthorizedCode),
    'pre-authorized_code': pre_authorized_code_types_1.PreAuthorizedCode.schema,
    tx_code: zod_1.z.string().optional(),
});
const authorizationCodeTokenRequestSchema = zod_1.z.object({
    grant_type: zod_1.z.literal(GrantType.AuthorizationCode),
    code: zod_1.z.string(),
    redirect_uri: zod_1.z.string().url().optional(),
    code_verifier: zod_1.z.string().optional(),
});
const tokenResponseSchema = zod_1.z.object({
    access_token: zod_1.z.string(),
    token_type: zod_1.z.string(), // BEARER
    expires_in: zod_1.z.number(),
    refresh_token: zod_1.z.string().optional(),
    scope: zod_1.z.string().optional(),
    c_nonce: zod_1.z.string().optional(),
    c_nonce_expires_in: zod_1.z.number().optional(),
    // REQUIRED when the authorization_details parameter is used to request issuance of a certain Credential Configuration
    // authorization_details?: AuthorizationDetails
});
const TokenRequestAuthorizationCode = (value) => authorizationCodeTokenRequestSchema.parse(value);
exports.TokenRequestAuthorizationCode = TokenRequestAuthorizationCode;
exports.TokenRequestAuthorizationCode.schema = authorizationCodeTokenRequestSchema;
const TokenRequestPreAuthorizedCode = (value) => preAuthorizedCodeTokenRequestSchema.parse(value);
exports.TokenRequestPreAuthorizedCode = TokenRequestPreAuthorizedCode;
const tokenRequestSchema = authorizationCodeTokenRequestSchema.or(preAuthorizedCodeTokenRequestSchema);
const TokenRequest = (value) => tokenRequestSchema.parse(value);
exports.TokenRequest = TokenRequest;
exports.TokenRequest.schema = tokenRequestSchema;
const TokenResponse = (value) => tokenResponseSchema.parse(value);
exports.TokenResponse = TokenResponse;
exports.TokenResponse.schema = tokenResponseSchema;
//# sourceMappingURL=token-request.types.js.map