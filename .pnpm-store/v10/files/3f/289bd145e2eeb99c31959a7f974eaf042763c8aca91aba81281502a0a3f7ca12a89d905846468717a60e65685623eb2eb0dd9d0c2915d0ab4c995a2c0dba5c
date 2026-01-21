"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthorizationRequest = exports.AuthorizationRequestDcql = exports.AuthorizationRequestPe = void 0;
const zod_1 = require("zod");
const dcql_type_1 = require("./dcql.type");
const presentation_exchange_types_1 = require("./presentation-exchange.types");
const request_object_types_1 = require("./request-object.types");
// https://datatracker.ietf.org/doc/html/rfc6749#section-4.1.1
// https://openid.net/specs/openid-4-verifiable-presentations-1_0-ID2.html#name-authorization-request
// https://openid.net/specs/openid-4-verifiable-presentations-1_0-ID2.html#section-5-10
const commonAuthzRequestSchema = request_object_types_1.commonReqSchema.extend({
    response_type: zod_1.z.union([zod_1.z.literal('vp_token'), zod_1.z.literal('id_token'), zod_1.z.string()]).optional(),
    client_id_scheme: zod_1.z.string().optional(),
    client_metadata_uri: zod_1.z.string().optional(),
    response_mode: zod_1.z.enum(['direct_post', 'query', 'fragment']).optional(),
    request_uri: zod_1.z.string().url().optional(),
});
const authorizationRequestPeSchema = commonAuthzRequestSchema
    .and(presentation_exchange_types_1.PresentationExchange.schema)
    .superRefine((data, ctx) => {
    if (!data.request_uri && !data.nonce && !data.response_type && !data.presentation_definition) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            message: 'When request_uri is not present, response_type or nonce or presentation_definition is required',
            path: ['nonce', 'response_type', 'presentation_definition'],
        });
    }
});
const AuthorizationRequestPe = (value) => authorizationRequestPeSchema.parse(value);
exports.AuthorizationRequestPe = AuthorizationRequestPe;
exports.AuthorizationRequestPe.schema = authorizationRequestPeSchema;
const authorizationRequestDcqlSchema = commonAuthzRequestSchema
    .and(dcql_type_1.Dcql.schema)
    .superRefine((data, ctx) => {
    if (!data.request_uri && !data.nonce && !data.response_type) {
        ctx.addIssue({
            code: zod_1.z.ZodIssueCode.custom,
            message: 'When request_uri is not present, response_type or nonce is required',
            path: ['nonce', 'response_type'],
        });
    }
});
const AuthorizationRequestDcql = (value) => authorizationRequestDcqlSchema.parse(value);
exports.AuthorizationRequestDcql = AuthorizationRequestDcql;
exports.AuthorizationRequestDcql.schema = authorizationRequestDcqlSchema;
const authorizationRequestSchema = authorizationRequestDcqlSchema.or(authorizationRequestPeSchema);
const AuthorizationRequest = (value) => authorizationRequestSchema.parse(value);
exports.AuthorizationRequest = AuthorizationRequest;
exports.AuthorizationRequest.schema = authorizationRequestSchema;
//# sourceMappingURL=authorization-request.types.js.map