"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequestObject = exports.RequestObjectDcql = exports.RequestObjectPe = exports.commonReqSchema = void 0;
const zod_1 = require("zod");
const verifier_metadata_types_1 = require("./verifier-metadata.types");
const presentation_exchange_types_1 = require("./presentation-exchange.types");
const dcql_type_1 = require("./dcql.type");
// https://openid.net/specs/openid-4-verifiable-presentations-1_0-24.html
// https://www.rfc-editor.org/rfc/rfc9101.html
// https://www.rfc-editor.org/rfc/rfc6749.html
exports.commonReqSchema = zod_1.z.object({
    response_type: zod_1.z.union([zod_1.z.literal('vp_token'), zod_1.z.literal('id_token'), zod_1.z.string()]),
    client_id: zod_1.z.string(),
    state: zod_1.z.string().optional(),
    scope: zod_1.z.string().optional(),
    client_metadata: verifier_metadata_types_1.VerifierMetadata.schema.optional(),
    transaction_data: zod_1.z.array(zod_1.z.string()).optional(),
    nonce: zod_1.z.string().optional(),
    response_mode: zod_1.z.enum(['direct_post', 'query', 'fragment', 'dc_api.jwt', 'dc_api']),
    response_uri: zod_1.z.string().url().optional(),
    redirect_uri: zod_1.z.string().url().optional(),
});
const commonRequestObjectSchema = exports.commonReqSchema.extend({
    iss: zod_1.z.string().optional(),
    aud: zod_1.z.string().optional().or(zod_1.z.array(zod_1.z.string())),
    sub: zod_1.z.string().optional(),
    exp: zod_1.z.number().optional(),
    nbf: zod_1.z.number().optional(),
    iat: zod_1.z.number().optional(),
    jti: zod_1.z.string().optional(),
    wallet_nonce: zod_1.z.string().optional(),
    expected_origins: zod_1.z.array(zod_1.z.string()).optional(),
});
const requestObjectPeSchema = commonRequestObjectSchema.and(presentation_exchange_types_1.PresentationExchange.schema);
const RequestObjectPe = (value) => requestObjectPeSchema.parse(value);
exports.RequestObjectPe = RequestObjectPe;
exports.RequestObjectPe.schema = requestObjectPeSchema;
const requestObjectDcqlSchema = commonRequestObjectSchema.and(dcql_type_1.Dcql.schema);
const RequestObjectDcql = (value) => requestObjectDcqlSchema.parse(value);
exports.RequestObjectDcql = RequestObjectDcql;
exports.RequestObjectDcql.schema = requestObjectDcqlSchema;
const requestObjectSchema = requestObjectPeSchema.or(requestObjectDcqlSchema);
const RequestObject = (value) => requestObjectSchema.parse(value);
exports.RequestObject = RequestObject;
exports.RequestObject.schema = requestObjectSchema;
//# sourceMappingURL=request-object.types.js.map