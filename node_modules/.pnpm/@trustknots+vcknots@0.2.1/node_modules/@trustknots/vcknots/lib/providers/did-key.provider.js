"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.did = void 0;
const did = () => {
    return {
        kind: 'did-provider',
        name: 'default-did-key-provider',
        single: false,
        async resolveDid(kid) {
            const { Resolver } = await import('did-resolver');
            const key = await import('key-did-resolver');
            const keyResolver = key.getResolver();
            const didResolver = new Resolver(keyResolver);
            const doc = await didResolver.resolve(kid);
            return doc.didDocument;
        },
        canHandle(method) {
            return method === 'key';
        },
    };
};
exports.did = did;
//# sourceMappingURL=did-key.provider.js.map