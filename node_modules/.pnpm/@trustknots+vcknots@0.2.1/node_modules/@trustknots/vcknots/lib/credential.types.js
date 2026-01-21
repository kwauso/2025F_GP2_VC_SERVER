"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtVcJsonSchema = exports.verifiableCredentialSchema = void 0;
exports.parseVerifiableCredentialBase = parseVerifiableCredentialBase;
const z = __importStar(require("zod"));
const verifiableCredentialSchema = (t) => z
    .object({
    '@context': z.array(z.string()),
    id: z.string().url().optional(),
    type: z.array(z.string()),
    issuer: z.string().url(),
    issuanceDate: z.string().datetime({ offset: true }),
})
    .and(t);
exports.verifiableCredentialSchema = verifiableCredentialSchema;
const jwtVcJsonSchema = (t) => z.object({
    credentialSubject: z
        .object({
        id: z.string().url(),
    })
        .and(t)
        .optional(),
});
exports.jwtVcJsonSchema = jwtVcJsonSchema;
const jwtVcJsonHeaderSchema = z.object({
    alg: z.string(),
    typ: z.literal('JWT'),
    kid: z.string().optional(),
});
const jwtVcJsonBodySchema = (t) => z.object({
    vc: (0, exports.verifiableCredentialSchema)((0, exports.jwtVcJsonSchema)(t)),
    iss: z.string(), // issuer
    sub: z.string(), // id contained in the credentialSubject
    nbf: z.number().optional(), // issuanceDate
    exp: z.number().optional(), // expirationDate
    jti: z.string().optional(), // id of the verifiable credential
});
var CredentialFormats;
(function (CredentialFormats) {
    CredentialFormats["JWT_VC_JSON"] = "jwt_vc_json";
    CredentialFormats["JWT_VC_JSON_LD"] = "jwt_vc_json-ld";
    CredentialFormats["LDP_VC"] = "ldp_vc";
})(CredentialFormats || (CredentialFormats = {}));
const jwkSchema = z
    .object({
    e: z.string().optional(),
    n: z.string().optional(),
    kty: z.string().optional(),
    x: z.string().optional(),
    y: z.string().optional(),
    crv: z.string().optional(),
})
    .and(z.record(z.string(), z.unknown()));
const proofJwtHeaderSchema = z.object({
    alg: z.string(),
    typ: z.string().optional(),
    kid: z.string().optional(),
    jwk: jwkSchema.optional(),
    x5c: z.array(z.string()).optional(),
    trust_chain: z.array(z.string()).optional(),
});
const proofJwtBodySchema = z.object({
    iss: z.string().optional(),
    aud: z.string().optional().or(z.array(z.string())),
    iat: z.number().optional(),
    nonce: z.string().optional(),
});
const proofJwtSchema = z.object({
    header: proofJwtHeaderSchema,
    payload: proofJwtBodySchema,
});
const verifiableCredentialBaseSchema = z
    .object({
    '@context': z.array(z.string()),
    id: z.string().url().optional(),
    type: z.array(z.string()),
    issuer: z.string().url(),
    issuanceDate: z.string().datetime({ offset: true }),
})
    .passthrough();
function parseVerifiableCredentialBase(input) {
    const result = verifiableCredentialBaseSchema.safeParse(input);
    if (!result.success) {
        return false;
    }
    return true;
}
//# sourceMappingURL=credential.types.js.map