"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inMemoryPreAuthorizedCodeStore = void 0;
const inMemoryPreAuthorizedCodeStore = () => {
    const codes = new Set();
    return {
        kind: 'pre-authorized-code-store-provider',
        name: 'in-memory-pre-authorized-code-provider',
        single: true,
        async save(code) {
            codes.add(code);
            return;
        },
        async validate(code) {
            return codes.has(code);
        },
        async delete(code) {
            codes.delete(code);
        },
    };
};
exports.inMemoryPreAuthorizedCodeStore = inMemoryPreAuthorizedCodeStore;
//# sourceMappingURL=in-memory-pre-authorized-code-store.provider.js.map