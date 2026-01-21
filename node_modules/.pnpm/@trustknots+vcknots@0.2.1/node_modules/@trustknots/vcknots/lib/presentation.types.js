"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifiablePresentationSchema = exports.jwtVpJsonSchema = exports.jwtVpJsonBodySchema = exports.jwtVpJsonHeaderSchema = exports.ProofTypes = void 0;
const credential_types_1 = require("./credential.types");
const zod_1 = require("zod");
var ProofTypes;
(function (ProofTypes) {
    ProofTypes["JWT"] = "jwt";
})(ProofTypes || (exports.ProofTypes = ProofTypes = {}));
exports.jwtVpJsonHeaderSchema = zod_1.z.object({
    alg: zod_1.z.string(),
    typ: zod_1.z.literal('JWT'),
    kid: zod_1.z.string().optional(),
});
const jwtVpJsonBodySchema = (t) => zod_1.z.object({
    vp: (0, exports.verifiablePresentationSchema)(t),
    iss: zod_1.z.string().optional(), // issuer
    aud: zod_1.z.string().optional(), // audience
    nbf: zod_1.z.number().optional(), // issuanceDate
    exp: zod_1.z.number().optional(), // expirationDate
    jti: zod_1.z.string().optional(), // id of the verifiable credential
    nonce: zod_1.z.string(), // TODO: we have to discuss whether this should be optional or not (not compliant with the spec)
});
exports.jwtVpJsonBodySchema = jwtVpJsonBodySchema;
const jwtVpJsonSchema = (t) => zod_1.z.object({
    header: exports.jwtVpJsonHeaderSchema,
    payload: (0, exports.jwtVpJsonBodySchema)(t),
});
exports.jwtVpJsonSchema = jwtVpJsonSchema;
const verifiablePresentationSchema = (t) => zod_1.z.object({
    '@context': zod_1.z.array(zod_1.z.string()).optional(),
    id: zod_1.z.string().url().optional(),
    type: zod_1.z.array(zod_1.z.string()),
    verifiableCredential: zod_1.z.array(zod_1.z.string().or((0, credential_types_1.verifiableCredentialSchema)((0, credential_types_1.jwtVcJsonSchema)(t)))),
    holder: zod_1.z.string().url().optional(),
    nonce: zod_1.z.string().optional(),
});
exports.verifiablePresentationSchema = verifiablePresentationSchema;
//# sourceMappingURL=presentation.types.js.map