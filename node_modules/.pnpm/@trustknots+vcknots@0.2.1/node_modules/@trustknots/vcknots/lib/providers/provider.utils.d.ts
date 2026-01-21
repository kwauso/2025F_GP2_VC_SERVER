import { Provider } from './provider.types';
export type CanHandle<U> = {
    canHandle(u: U): boolean;
};
export declare const selectProvider: <T extends Provider & CanHandle<U>, U>(candidates: T[], u: U) => T;
