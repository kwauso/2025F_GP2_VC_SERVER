"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CredentialIssuerMetadata = exports.CredentialConfigurationId = exports.CredentialIssuer = void 0;
const zod_1 = require("zod");
/**
 * Zod schema for LogoDetails.
 * Details for a logo image.
 */
const logoDetailsSchema = zod_1.z.object({
    /**
     * URL of the logo image.
     */
    uri: zod_1.z.string().url(),
    /**
     * (Optional) Alternative text for the logo image.
     */
    alt_text: zod_1.z.string().optional(),
});
/**
 * Zod schema for ClaimDisplay.
 * Display properties for a specific Claim.
 */
const claimDisplaySchema = zod_1.z.object({
    /**
     * The human-readable name (label) for the claim.
     */
    name: zod_1.z.string().optional(),
    /**
     * (Optional) String representing the locale of the display information.
     */
    locale: zod_1.z.string().optional(),
});
/**
 * Zod schema for IssuerDisplay.
 * Display properties for an Issuer.
 */
const issuerDisplaySchema = zod_1.z.object({
    /**
     * The name of the issuer to be displayed to the end-user.
     */
    name: zod_1.z.string().optional(),
    /**
     * (Optional) String representing the locale of the display information, e.g., "en-US", "ja-JP".
     */
    locale: zod_1.z.string().optional(),
    /**
     * (Optional) URL of the issuer's logo.
     */
    logo: logoDetailsSchema.optional(),
    /**
     * (Optional) A description of the issuer.
     */
    description: zod_1.z.string().optional(),
    /**
     * (Optional) Background color for the issuer's display card (HEX string).
     */
    background_color: zod_1.z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/, 'Must be a valid HEX color code')
        .optional(),
    background_image: zod_1.z.string().optional(),
    /**
     * (Optional) Text color for the issuer's display card (HEX string).
     */
    text_color: zod_1.z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/, 'Must be a valid HEX color code')
        .optional(),
});
/**
 * Zod schema for CredentialDisplay.
 * Display properties for a Credential.
 */
const credentialDisplaySchema = zod_1.z.object({
    /**
     * The name of the credential to be displayed to the end-user.
     */
    name: zod_1.z.string().optional(),
    /**
     * (Optional) String representing the locale of the display information, e.g., "en-US", "ja-JP".
     */
    locale: zod_1.z.string().optional(),
    /**
     * (Optional) URL of the credential's logo.
     */
    logo: logoDetailsSchema.optional(),
    /**
     * (Optional) A description of the credential.
     */
    description: zod_1.z.string().optional(),
    /**
     * (Optional) Background color for the credential's display card (HEX string).
     */
    background_color: zod_1.z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/, 'Must be a valid HEX color code')
        .optional(),
    background_image: zod_1.z.string().optional(),
    /**
     * (Optional) Text color for the credential's display card (HEX string).
     */
    text_color: zod_1.z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/, 'Must be a valid HEX color code')
        .optional(),
    /**
     * (Optional) Title for the credential display.
     */
    title: zod_1.z.string().optional(), // As per Credential Manifest spec, could be an object too.
    /**
     * (Optional) Subtitle for the credential display.
     */
    subtitle: zod_1.z.string().optional(), // As per Credential Manifest spec, could be an object too.
});
/**
 * Zod schema for ClaimDetails.
 * Details about a specific claim within the credentialSubject.
 */
const claimDetailsSchema = zod_1.z.object({
    /**
     * (Optional) If true, this claim must be present in the credential.
     */
    mandatory: zod_1.z.boolean().optional(),
    /**
     * (Optional) The data type of the claim, e.g., "string", "number", "date".
     */
    value_type: zod_1.z.string().optional(),
    /**
     * (Optional) Display properties for this specific claim.
     */
    display: zod_1.z.array(claimDisplaySchema).optional(),
});
/**
 * Zod schema for CredentialDefinition.
 * Defines the type and claims of a credential.
 */
const credentialDefinitionSchema = zod_1.z.object({
    /**
     * An array of strings, where each string is a URI identifying the type of the credential.
     * The first URI is the primary type. E.g., ["VerifiableCredential", "UniversityDegreeCredential"].
     */
    type: zod_1.z.array(zod_1.z.string()).nonempty(),
    /**
     * (Optional) A JSON object that defines the claims structure within the `credentialSubject`
     * of the Verifiable Credential. Keys are claim names, and values can be objects
     * specifying details like `mandatory` or display properties.
     */
    credentialSubject: zod_1.z.record(zod_1.z.string(), claimDetailsSchema).optional(),
});
/**
 * Zod schema for ProofTypeSupported.
 * Defines the supported proof types and their associated signing algorithms.
 */
const proofTypeSupportedSchema = zod_1.z.object({
    /**
     * An array of JWA [RFC7515] algorithm [JWA] values supported for proof signing.
     * E.g., ["ES256", "ES384"].
     */
    proof_signing_alg_values_supported: zod_1.z.array(zod_1.z.string()),
});
/**
 * Zod schema for CredentialConfigurationSupported.
 * Describes a supported credential configuration by the Issuer.
 * This is part of `credential_configurations_supported` in `CredentialIssuerMetadata`.
 */
const credentialConfigurationSchema = zod_1.z.object({
    /**
     * The format of the credential, e.g., "jwt_vc_json", "ldp_vc".
     * Can also be an array of supported formats.
     */
    format: zod_1.z.union([zod_1.z.string(), zod_1.z.array(zod_1.z.string())]),
    /**
     * (Optional) The scope string that the Wallet must use to request this credential.
     */
    scope: zod_1.z.string().optional(),
    /**
     * (Optional) An array of strings representing supported cryptographic binding methods.
     * E.g., "jwk", "did:example".
     */
    cryptographic_binding_methods_supported: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * (Optional) An array of strings representing cryptographic suites used to sign/prove the credential.
     * E.g., "ES256K", "EdDSA".
     */
    cryptographic_suites_supported: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * An object defining the structure and type of the credential.
     */
    credential_definition: credentialDefinitionSchema,
    /**
     * (Optional) An object mapping proof types to their supported signing algorithms.
     * E.g., { "jwt": { "proof_signing_alg_values_supported": ["ES256"] } }.
     * If not present, the Wallet must use a proof type appropriate for the credential format.
     */
    proof_types_supported: zod_1.z.record(zod_1.z.string(), proofTypeSupportedSchema).optional(),
    /**
     * (Optional) An array of JWA [RFC7515] algorithm [JWA] values supported by the
     * Credential Issuer for signing credentials.
     */
    credential_signing_alg_values_supported: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * (Optional) Information about the credential type for display purposes in the wallet.
     */
    display: zod_1.z.array(credentialDisplaySchema).optional(),
    /**
     * (Optional for VCI spec, but often used) Order of claims.
     * If present, it's an array of claim names specifying the order in which they should be displayed.
     */
    order: zod_1.z.array(zod_1.z.string()).optional(),
});
const credentialIssuerSchema = zod_1.z.string().url().brand('CredentialIssuer');
const credentialConfigurationIdSchema = zod_1.z.string().brand('CredentialConfigurationId');
/**
 * Zod schema for CredentialIssuerMetadata.
 * Represents the metadata of a Credential Issuer.
 * This is typically published at a well-known URI (`/.well-known/openid-credential-issuer`).
 * Based on OpenID for Verifiable Credential Issuance specification.
 */
const credentialIssuerMetadataSchema = zod_1.z.object({
    /**
     * The issuer's identifier (URL).
     */
    credential_issuer: credentialIssuerSchema,
    /**
     * URL of the issuer's OAuth 2.0 Authorization Server.
     * Required if the issuer uses OAuth 2.0 for authorization.
     */
    authorization_servers: zod_1.z.array(zod_1.z.string().url()).optional(),
    /**
     * URL of the Credential Endpoint.
     */
    credential_endpoint: zod_1.z.string().url(),
    /**
     * (Optional) URL of the Batch Credential Endpoint.
     */
    batch_credential_endpoint: zod_1.z.string().url().optional(),
    /**
     * (Optional) URL of the Deferred Credential Endpoint.
     */
    deferred_credential_endpoint: zod_1.z.string().url().optional(),
    /**
     * (Optional) A JSON array of strings representing supported JWA [RFC7518]
     * encryption algorithm (alg values) for encrypting credential responses.
     */
    credential_response_encryption_alg_values_supported: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * (Optional) A JSON array of strings representing supported JWA [RFC7518]
     * encryption algorithm (enc values) for encrypting credential responses.
     */
    credential_response_encryption_enc_values_supported: zod_1.z.array(zod_1.z.string()).optional(),
    /**
     * (Optional) Boolean value specifying whether the issuer requires credential
     * responses to be encrypted. Default is false.
     */
    require_credential_response_encryption: zod_1.z.boolean().optional(),
    /**
     * (Optional) A JSON object map where keys are credential configuration IDs
     * and values are objects containing metadata about the supported credential type.
     * This effectively replaces or complements `credential_manifest_uri`.
     * fix
     * https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0-ID1.html#name-credential-issuer-metadata-p
     * REQUIRED. Object that describes specifics of the Credential that the Credential Issuer supports issuance of.
     */
    credential_configurations_supported: zod_1.z.record(zod_1.z.string(), credentialConfigurationSchema),
    // .optional(),
    /**
     * (Optional) URL of the Credential Manifest for this issuer.
     * This manifest contains a list of credential types the issuer can issue.
     */
    credential_manifest_uri: zod_1.z.string().url().optional(),
    /**
     * (Optional) Information about the issuer for display purposes in the wallet.
     */
    display: zod_1.z.array(issuerDisplaySchema).optional(),
});
const CredentialIssuer = (value) => credentialIssuerSchema.parse(value);
exports.CredentialIssuer = CredentialIssuer;
exports.CredentialIssuer.schema = credentialIssuerSchema;
const CredentialConfigurationId = (value) => credentialConfigurationIdSchema.parse(value);
exports.CredentialConfigurationId = CredentialConfigurationId;
exports.CredentialConfigurationId.schema = credentialConfigurationIdSchema;
const CredentialIssuerMetadata = (value) => credentialIssuerMetadataSchema.parse(value);
exports.CredentialIssuerMetadata = CredentialIssuerMetadata;
//# sourceMappingURL=credential-issuer.types.js.map