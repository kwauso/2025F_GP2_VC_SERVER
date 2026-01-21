import { ExtensionRegistry } from '../extensions/extension.registry';
import { VcknotsOptions } from '../vcknots.options';
import { Provider } from './provider.types';
type ArrayUnless<P extends Provider> = P['single'] extends true ? P : P[];
export type ProviderMap = {
    [K in Provider['kind']]: ArrayUnless<Extract<Provider, {
        kind: K;
    }>>;
};
type CanHandle<U> = {
    canHandle(u: U): boolean;
};
export type SelectableProvider<K extends keyof ProviderMap, U> = ProviderMap[K] extends (infer E)[] ? E extends Provider ? E['single'] extends false ? E extends CanHandle<U> ? E : never : never : never : never;
export type ProviderRegistry = {
    get<K extends keyof ProviderMap>(kind: K): ProviderMap[K];
    select<K extends keyof ProviderMap, T extends SelectableProvider<K, U>, U>(kind: K, u: U): T;
};
export type WithProviderRegistry = {
    providers: ProviderRegistry;
};
export declare const initializeProviderRegistry: (options?: VcknotsOptions, extensions?: ExtensionRegistry) => ProviderRegistry;
export declare const withProviderRegistry: {
    providers: {
        get: () => never;
        select: () => never;
    };
};
export {};
