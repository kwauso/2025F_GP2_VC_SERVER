"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialRequest = exports.ProofTypes = exports.CredentialFormats = void 0;
const zod_1 = require("zod");
// https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html#appendix-A.1
var CredentialFormats;
(function (CredentialFormats) {
    CredentialFormats["JWT_VC_JSON"] = "jwt_vc_json";
    CredentialFormats["JWT_VC_JSON_LD"] = "jwt_vc_json-ld";
    CredentialFormats["LDP_VC"] = "ldp_vc";
})(CredentialFormats || (exports.CredentialFormats = CredentialFormats = {}));
var ProofTypes;
(function (ProofTypes) {
    ProofTypes["JWT"] = "jwt";
    ProofTypes["LDP_VP"] = "ldp_vp";
})(ProofTypes || (exports.ProofTypes = ProofTypes = {}));
// https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0-ID1.html#name-credential-request
const credentialRequestCommonSchema = zod_1.z.object({
    credential_identifier: zod_1.z.string().optional(),
    format: zod_1.z.nativeEnum(CredentialFormats).optional(),
    proof: zod_1.z
        .object({
        proof_type: zod_1.z.nativeEnum(ProofTypes),
    })
        .optional(),
    credential_response_encryption: zod_1.z
        .object({
        jwk: zod_1.z.string(),
        alg: zod_1.z.string(),
        enc: zod_1.z.string(),
    })
        .optional(),
});
const credentialRequestJwtVcJsonSchema = zod_1.z.object({
    credential_definition: zod_1.z.object({
        type: zod_1.z.array(zod_1.z.string()),
        credentialSubject: zod_1.z.record(zod_1.z.string(), zod_1.z.string()).optional(),
    }),
});
const credentialRequestProofJwt = zod_1.z.object({
    proof: zod_1.z
        .object({
        jwt: zod_1.z.string().optional(),
    })
        .optional(),
});
const credentialRequestProofLdpVp = zod_1.z.object({
    proof: zod_1.z
        .object({
        ldp_vp: zod_1.z
            .object({
            holder: zod_1.z.string().optional(),
            proof: zod_1.z.object({
                domain: zod_1.z.string(),
                challenge: zod_1.z.string(),
            }),
        })
            .optional(),
    })
        .optional(),
});
const credentialRequestSchema = credentialRequestCommonSchema
    .and(credentialRequestJwtVcJsonSchema)
    .and(credentialRequestProofJwt)
    .and(credentialRequestProofLdpVp);
const CredentialRequest = (value) => credentialRequestSchema.parse(value);
exports.CredentialRequest = CredentialRequest;
//# sourceMappingURL=credential-request.types.js.map