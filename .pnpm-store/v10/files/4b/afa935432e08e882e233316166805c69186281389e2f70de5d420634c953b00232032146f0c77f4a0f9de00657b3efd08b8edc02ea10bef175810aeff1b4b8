"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.credentialOffer = void 0;
const credential_offer_types_1 = require("../credential-offer.types");
const credentialOffer = () => {
    return {
        kind: 'credential-offer-provider',
        name: 'default-credential-offer-provider',
        single: true,
        async create(issuer, configurations, options) {
            const txCode = options.usePreAuth &&
                options.txCode &&
                (0, credential_offer_types_1.TxCode)({
                    input_mode: options.txCode.inputMode,
                    length: options.txCode.length,
                    description: options.txCode.description,
                });
            const grants = options.usePreAuth
                ? {
                    'urn:ietf:params:oauth:grant-type:pre-authorized_code': {
                        'pre-authorized_code': options.code,
                        ...(txCode && { tx_code: txCode }),
                    },
                }
                : {
                    authorization_code: {
                        issuer_state: String(options.state),
                    },
                };
            return {
                credential_issuer: issuer.credential_issuer,
                credential_configuration_ids: configurations,
                grants,
            };
        },
    };
};
exports.credentialOffer = credentialOffer;
//# sourceMappingURL=credential-offer.provider.js.map