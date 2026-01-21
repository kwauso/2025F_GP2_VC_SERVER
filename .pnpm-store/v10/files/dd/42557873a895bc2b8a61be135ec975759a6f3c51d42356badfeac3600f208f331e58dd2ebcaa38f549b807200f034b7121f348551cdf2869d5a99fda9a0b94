"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeContext = void 0;
const extension_registry_1 = require("./extensions/extension.registry");
const provider_registry_1 = require("./providers/provider.registry");
const initializeContext = (options) => {
    const extensions = (0, extension_registry_1.initializeExtensionRegistry)(options);
    const providers = (0, provider_registry_1.initializeProviderRegistry)(options, extensions);
    return {
        options,
        providers,
        extensions,
    };
};
exports.initializeContext = initializeContext;
//# sourceMappingURL=vcknots.context.js.map