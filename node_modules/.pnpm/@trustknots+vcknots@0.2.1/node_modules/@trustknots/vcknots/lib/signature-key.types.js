"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Certificate = exports.tmpVerifierSignatureKeyPairSchema = exports.tmpKeyMeta = exports.signatureKeyPairSchema = exports.certificateSchema = void 0;
const zod_1 = require("zod");
const jwk_type_1 = require("./jwk.type");
const jwk = zod_1.z
    .object({
    e: zod_1.z.string().optional(),
    n: zod_1.z.string().optional(),
    kty: zod_1.z.string().optional(),
    x: zod_1.z.string().optional(),
    y: zod_1.z.string().optional(),
    crv: zod_1.z.string().optional(),
})
    .and(zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()));
const PEM_LABELS = '(PUBLIC KEY|PRIVATE KEY|ENCRYPTED PRIVATE KEY|EC PRIVATE KEY|RSA PRIVATE KEY|CERTIFICATE|CERTIFICATE REQUEST|X509 CRL|PKCS7|PKCS8)';
const PEM_REGEX = new RegExp(`^\\s*-----BEGIN (${PEM_LABELS})-----[\\r\\n]+([A-Za-z0-9+/=\\r\\n]+)[\\r\\n]+-----END \\1-----\\s*$`);
const PemStringSchema = zod_1.z.string().refine((val) => {
    const s = val.replace(/\r\n/g, '\n').trim();
    return PEM_REGEX.test(s);
}, { message: 'Invalid PEM format.' });
exports.certificateSchema = zod_1.z.array(PemStringSchema);
exports.signatureKeyPairSchema = zod_1.z.object({
    publicKey: jwk_type_1.jwkSchema,
    privateKey: jwk_type_1.jwkSchema,
});
exports.tmpKeyMeta = zod_1.z.object({
    format: zod_1.z.enum(['pem', 'jwk']),
    declaredAlg: zod_1.z.string(),
    kid: zod_1.z.string().optional(),
});
exports.tmpVerifierSignatureKeyPairSchema = zod_1.z.object({
    ...exports.tmpKeyMeta.shape,
    publicKey: zod_1.z.union([PemStringSchema, jwk]).optional(),
    privateKey: zod_1.z.union([PemStringSchema, jwk]),
});
const Certificate = (value) => exports.certificateSchema.parse(value);
exports.Certificate = Certificate;
exports.Certificate.schema = exports.certificateSchema;
//# sourceMappingURL=signature-key.types.js.map