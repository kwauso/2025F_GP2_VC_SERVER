"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClientIdentifier = exports.ClientIdScheme = exports.ClientIdSchemeSchema = void 0;
const zod_1 = require("zod");
// https://openid.net/specs/openid-4-verifiable-presentations-1_0-24.html#name-defined-client-identifier-s
exports.ClientIdSchemeSchema = zod_1.z.enum([
    'redirect_uri',
    'https',
    'did',
    'verifier_attestation',
    'x509_san_dns',
    'x509_san_uri',
    'web-origin',
]);
const ClientIdScheme = (value) => exports.ClientIdSchemeSchema.parse(value);
exports.ClientIdScheme = ClientIdScheme;
exports.ClientIdScheme.schema = exports.ClientIdSchemeSchema;
const schemeAlternation = exports.ClientIdSchemeSchema.options
    .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|');
const re = new RegExp(`^(?:${schemeAlternation}):.+$`);
const ClientIdentifierSchema = zod_1.z
    .string()
    .regex(re, 'Invalid client identifier')
    .transform((v) => v);
const ClientIdentifier = (value) => ClientIdentifierSchema.parse(value);
exports.ClientIdentifier = ClientIdentifier;
exports.ClientIdentifier.schema = ClientIdentifierSchema;
//# sourceMappingURL=client-id-scheme.types.js.map