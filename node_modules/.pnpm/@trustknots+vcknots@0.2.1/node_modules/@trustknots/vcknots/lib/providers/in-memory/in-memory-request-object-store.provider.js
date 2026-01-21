"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryRequestObjectStore = void 0;
const inMemoryRequestObjectStore = () => {
    const requestObjects = new Map();
    return {
        kind: 'request-object-store-provider',
        name: 'in-memory-request-object-store-provider',
        single: true,
        async fetch(id) {
            const requestObject = requestObjects.get(id) ?? null;
            if (requestObject == null)
                return null;
            return requestObject;
        },
        async save(id, requestObject) {
            requestObjects.set(id, requestObject);
        },
        async delete(id) {
            requestObjects.delete(id);
        },
    };
};
exports.inMemoryRequestObjectStore = inMemoryRequestObjectStore;
//# sourceMappingURL=in-memory-request-object-store.provider.js.map