"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectProvider = void 0;
const vcknots_error_1 = require("../errors/vcknots.error");
const selectProvider = (candidates, u) => {
    const provider = candidates.find((it) => it.canHandle(u)) ??
        (0, vcknots_error_1.raise)('PROVIDER_NOT_FOUND', { message: `No provider found which can handle: ${u}` });
    return provider;
};
exports.selectProvider = selectProvider;
//# sourceMappingURL=provider.utils.js.map