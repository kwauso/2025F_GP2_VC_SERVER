import { ErrorCodes } from './error.codes';
type VcknotsErrorOptions = ErrorOptions & {
    message?: string;
};
export declare class VcknotsError extends Error {
    constructor(code: ErrorCodes, options?: VcknotsErrorOptions);
}
export declare const err: (code: ErrorCodes, options?: VcknotsErrorOptions) => VcknotsError;
export declare const raise: (code: ErrorCodes, options?: VcknotsErrorOptions) => never;
export {};
