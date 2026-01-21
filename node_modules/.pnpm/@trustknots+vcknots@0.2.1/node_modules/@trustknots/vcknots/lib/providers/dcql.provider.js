"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dcql = void 0;
const dcql_type_1 = require("../dcql.type");
const errors_1 = require("../errors");
const dcql = () => {
    return {
        kind: 'credential-query-provider',
        name: 'default-dcql-provider',
        single: false,
        async generate(options) {
            if (options.kind !== 'dcql') {
                throw (0, errors_1.err)('ILLEGAL_ARGUMENT', {
                    message: `${options.kind} is not supported.`,
                });
            }
            return (0, dcql_type_1.Dcql)(options.query);
        },
        canHandle(query) {
            return query === 'dcql';
        },
    };
};
exports.dcql = dcql;
//# sourceMappingURL=dcql.provider.js.map