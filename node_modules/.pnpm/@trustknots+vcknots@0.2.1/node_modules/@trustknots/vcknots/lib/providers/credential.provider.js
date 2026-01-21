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
exports.credential = void 0;
const node_crypto_1 = require("node:crypto");
const jwt = __importStar(require("jsonwebtoken"));
const vcknots_error_1 = require("../errors/vcknots.error");
const credential = () => {
    return {
        kind: 'credential-provider',
        name: 'default-credential-provider',
        single: true,
        async verify(vc, issuer, presentationSubmission) {
            const issuerUrl = issuer.endsWith('/') ? issuer : `${issuer}/`;
            const res = await fetch(`${issuerUrl}.well-known/jwt-vc-issuer`);
            if (res.status !== 200) {
                throw (0, vcknots_error_1.err)('ISSUER_NOT_FOUND', { message: `Cannot fetch jwt-vc-issuer for: ${issuerUrl}` });
            }
            const body = await res.json();
            if (!body.jwks) {
                throw (0, vcknots_error_1.err)('JWKS_NOT_FOUND', {
                    message: `Missing JWKS section in jwt-vc-issuer for: ${issuerUrl}`,
                });
            }
            if (body.jwks.keys.length === 0) {
                throw (0, vcknots_error_1.err)('JWKS_NOT_FOUND', {
                    message: `Empty JWKS keys in jwt-vc-issuer for: ${issuerUrl}`,
                });
            }
            const jwks = body.jwks;
            const descriptorMap = presentationSubmission.descriptor_map;
            for (const map of descriptorMap) {
                if (!map.path_nested) {
                    throw (0, vcknots_error_1.err)('INVALID_PRESENTATION_SUBMISSION', {
                        message: 'Missing path_nested for path: $',
                    });
                }
                switch (map.path_nested.format) {
                    case 'jwt_vc':
                    case 'jwt_vc_json': {
                        const key = (0, node_crypto_1.createPublicKey)({ key: jwks.keys[0], format: 'jwk' });
                        const e = key.export({ format: 'pem', type: 'spki' });
                        const publicKey = e.toString();
                        try {
                            jwt.verify(vc, publicKey, {
                                complete: true,
                                ignoreNotBefore: true,
                            });
                        }
                        catch (e) {
                            throw (0, vcknots_error_1.err)('INVALID_JWT', {
                                message: 'Invalid VC signature detected',
                            });
                        }
                        return true;
                    }
                    default:
                        throw (0, vcknots_error_1.err)('INVALID_PRESENTATION_SUBMISSION', {
                            message: `Unsupported vc format: ${map.path_nested.format}`,
                        });
                }
            }
            return true;
        },
    };
};
exports.credential = credential;
//# sourceMappingURL=credential.provider.js.map