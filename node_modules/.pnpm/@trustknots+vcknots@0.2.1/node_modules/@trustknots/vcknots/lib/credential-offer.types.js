"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TxCode = exports.CredentialOffer = exports.credentialOfferSchema = void 0;
const zod_1 = require("zod");
const credential_issuer_types_1 = require("./credential-issuer.types");
const txCodeSchema = zod_1.z
    .object({
    input_mode: zod_1.z.enum(['numeric', 'text']).optional(),
    length: zod_1.z.number().int().positive().optional(),
    description: zod_1.z.string().optional(),
})
    .optional();
const preAuthorizedCodeGrantSchema = zod_1.z
    .object({
    'pre-authorized_code': zod_1.z.string(),
    tx_code: txCodeSchema,
})
    .optional();
const authorizationCodeGrantSchema = zod_1.z
    .object({
    issuer_state: zod_1.z.string().optional(),
})
    .optional();
const grantsSchema = zod_1.z
    .object({
    authorization_code: authorizationCodeGrantSchema,
    'urn:ietf:params:oauth:grant-type:pre-authorized_code': preAuthorizedCodeGrantSchema,
})
    .optional();
exports.credentialOfferSchema = zod_1.z.object({
    credential_issuer: credential_issuer_types_1.CredentialIssuer.schema,
    grants: grantsSchema,
    credential_configuration_ids: zod_1.z.array(credential_issuer_types_1.CredentialConfigurationId.schema).optional(),
});
const CredentialOffer = (value) => exports.credentialOfferSchema.parse(value);
exports.CredentialOffer = CredentialOffer;
exports.CredentialOffer.schema = exports.credentialOfferSchema;
const TxCode = (value) => txCodeSchema.parse(value);
exports.TxCode = TxCode;
exports.TxCode.schema = txCodeSchema;
//# sourceMappingURL=credential-offer.types.js.map