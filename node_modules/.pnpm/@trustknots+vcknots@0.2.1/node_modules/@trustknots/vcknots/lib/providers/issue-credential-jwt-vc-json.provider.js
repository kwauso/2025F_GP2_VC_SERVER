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
exports.issueCredentialJwt = void 0;
const node_crypto_1 = require("node:crypto");
const z = __importStar(require("zod"));
const vcknots_error_1 = require("../errors/vcknots.error");
const issueCredentialJwt = (options) => {
    if (options?.identifier) {
        const id = options.identifier();
        if (!z.string().url().safeParse(id).success) {
            throw (0, vcknots_error_1.raise)('INVALID_OPTIONS', {
                message: 'Identifier must be a valid URL.',
            });
        }
    }
    return {
        kind: 'issue-credential-provider',
        name: 'default-issue-credential-w3c-jwt-vc-json-provider',
        single: false,
        createCredential(credentialIssuer, configuration, proof, claimsOptions) {
            const today = new Date();
            const kid = proof.header.kid;
            if (!kid) {
                throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                    message: 'Unsupported proof header.',
                });
            }
            const credentialClaims = {};
            const credentialSubject = configuration.credential_definition.credentialSubject;
            if (credentialSubject && Object.keys(credentialSubject).length > 0 && claimsOptions) {
                for (const [key, value] of Object.entries(credentialSubject)) {
                    if (value.mandatory === true && !(key in claimsOptions)) {
                        throw (0, vcknots_error_1.raise)('INVALID_CLAIMS', {
                            message: `Claim ${key} is not defined as mandatory in the credential definition.`,
                        });
                    }
                    if (key in claimsOptions) {
                        // unsupported  image media types such as image/jpeg as defined in IANA media type registry for images (https://www.iana.org/assignments/media-types/media-types.xhtml#image)
                        if (value.value_type === 'string') {
                            credentialClaims[key] = String(claimsOptions[key]);
                        }
                        else if (value.value_type === 'number') {
                            credentialClaims[key] = Number(claimsOptions[key]);
                        }
                        else {
                            credentialClaims[key] = claimsOptions[key];
                        }
                    }
                }
            }
            const id = options?.identifier
                ? options.identifier()
                : `${credentialIssuer}/vc/${(0, node_crypto_1.randomUUID)().replaceAll('-', '')}`;
            const verifiableCredential = {
                '@context': ['https://www.w3.org/2018/credentials/v1'],
                id,
                type: configuration.credential_definition.type,
                issuer: credentialIssuer,
                issuanceDate: today.toISOString(),
                credentialSubject: {
                    id: kid,
                    ...credentialClaims,
                },
            };
            return verifiableCredential;
        },
        canHandle(format) {
            return format === 'jwt_vc_json';
        },
    };
};
exports.issueCredentialJwt = issueCredentialJwt;
//# sourceMappingURL=issue-credential-jwt-vc-json.provider.js.map