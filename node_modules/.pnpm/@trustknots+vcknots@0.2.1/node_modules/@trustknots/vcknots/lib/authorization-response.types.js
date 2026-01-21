"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthorizationResponse = void 0;
const zod_1 = require("zod");
const presentation_submission_types_1 = require("./presentation-submission.types");
// https://openid.net/specs/openid-4-verifiable-presentations-1_0-ID2.html#section-6.1
const vpTokenSchema = zod_1.z.string().or(zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()));
const authorizationResponseSchema = zod_1.z.object({
    vp_token: vpTokenSchema.or(zod_1.z.array(vpTokenSchema)),
    presentation_submission: presentation_submission_types_1.PresentationSubmission.schema,
    state: zod_1.z.string().optional(),
});
const AuthorizationResponse = (value) => authorizationResponseSchema.parse(value);
exports.AuthorizationResponse = AuthorizationResponse;
exports.AuthorizationResponse.schema = authorizationResponseSchema;
//# sourceMappingURL=authorization-response.types.js.map