"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeExtensionRegistry = void 0;
const initializeExtensionRegistry = (options) => {
    const extensions = options?.extensions?.flat() ?? [];
    const match = (provider, method) => {
        const on = `${provider.kind}.${method.toString()}`;
        // FIXME reduce O(n)
        // FIXME support glob pattern
        return extensions.filter((it) => it.on === on);
    };
    return {
        weave(provider) {
            const proxy = new Proxy(provider, {
                get(target, propKey, receiver) {
                    const original = target[propKey];
                    if (typeof original === 'function') {
                        const matchers = match(target, propKey);
                        if (matchers.length === 0)
                            return original;
                        const apply = (candidates, target, args) => {
                            if (candidates.length === 0)
                                return original.apply(target, args);
                            const [current, ...next] = candidates;
                            return current.intercept((xs) => apply(next, target, xs), args);
                        };
                        return function __vcknots_extension_proxy__(...args) {
                            const result = apply(matchers, target, args);
                            return result;
                        };
                    }
                    return Reflect.get(target, propKey, receiver);
                },
            });
            return proxy;
        },
    };
};
exports.initializeExtensionRegistry = initializeExtensionRegistry;
//# sourceMappingURL=extension.registry.js.map