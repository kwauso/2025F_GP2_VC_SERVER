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
exports.jwtSignature = void 0;
const vcknots_error_1 = require("../errors/vcknots.error");
const node_crypto_1 = require("node:crypto");
const jwt = __importStar(require("jsonwebtoken"));
const jwtSignature = () => {
    return {
        kind: 'jwt-signature-provider',
        name: 'default-jwt-signature-provider',
        single: true,
        async verify(token, publicKey) {
            if (typeof token !== 'string') {
                throw (0, vcknots_error_1.err)('INVALID_TOKEN', {
                    message: 'Token is not supported.',
                });
            }
            const key = (0, node_crypto_1.createPublicKey)({ key: publicKey, format: 'jwk' });
            const e = key.export({ format: 'pem', type: 'spki' });
            const pemKey = e.toString();
            try {
                jwt.verify(token, pemKey);
            }
            catch (e) {
                if (e instanceof jwt.JsonWebTokenError) {
                    throw (0, vcknots_error_1.err)('INVALID_JWT', {
                        message: 'Invalid signature detected.',
                    });
                }
                throw (0, vcknots_error_1.err)('INTERNAL_SERVER_ERROR', {
                    message: `Unexpected error: ${e}.`,
                });
            }
            return true;
        },
    };
};
exports.jwtSignature = jwtSignature;
//# sourceMappingURL=jwt-signature.provider.js.map