"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.presentationExchange = void 0;
const vcknots_error_1 = require("../errors/vcknots.error");
const presentation_exchange_types_1 = require("../presentation-exchange.types");
const presentationExchange = () => {
    return {
        kind: 'credential-query-provider',
        name: 'default-presentation-exchange-provider',
        single: false,
        async generate(options) {
            if (options.kind !== 'presentation-exchange') {
                throw (0, vcknots_error_1.err)('ILLEGAL_ARGUMENT', { message: `"${options.kind}" is not supported.` });
            }
            return (0, presentation_exchange_types_1.PresentationExchange)(options.query);
        },
        canHandle(query) {
            return query === 'presentation-exchange';
        },
    };
};
exports.presentationExchange = presentationExchange;
//# sourceMappingURL=presentation-exchange.provider.js.map