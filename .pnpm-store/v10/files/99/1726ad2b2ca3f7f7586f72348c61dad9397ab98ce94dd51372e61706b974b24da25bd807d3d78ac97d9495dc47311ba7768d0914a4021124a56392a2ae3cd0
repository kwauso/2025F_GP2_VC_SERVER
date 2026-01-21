"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestObjectId = void 0;
const node_crypto_1 = require("node:crypto");
const request_object_id_types_1 = require("../request-object-id.types");
const requestObjectId = () => {
    return {
        kind: 'request-object-id-provider',
        name: 'default-request-object-id-provider',
        single: true,
        async generate() {
            return (0, request_object_id_types_1.RequestObjectId)((0, node_crypto_1.randomUUID)().replaceAll('-', ''));
        },
    };
};
exports.requestObjectId = requestObjectId;
//# sourceMappingURL=request-object-id.provider.js.map