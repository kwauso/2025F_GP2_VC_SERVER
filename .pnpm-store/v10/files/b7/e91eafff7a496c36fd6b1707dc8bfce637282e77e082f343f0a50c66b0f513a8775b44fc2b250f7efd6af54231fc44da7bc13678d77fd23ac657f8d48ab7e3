"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.raise = exports.err = exports.VcknotsError = void 0;
class VcknotsError extends Error {
    constructor(code, options) {
        super(`${options?.message ?? ''}`, options);
        this.name = code;
        Error.captureStackTrace?.(this, VcknotsError);
    }
}
exports.VcknotsError = VcknotsError;
const err = (code, options) => {
    return new VcknotsError(code, options);
};
exports.err = err;
const raise = (code, options) => {
    throw (0, exports.err)(code, options);
};
exports.raise = raise;
//# sourceMappingURL=vcknots.error.js.map