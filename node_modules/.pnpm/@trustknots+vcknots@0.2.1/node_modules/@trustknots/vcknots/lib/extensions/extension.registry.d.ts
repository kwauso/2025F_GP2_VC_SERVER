import { Provider } from '../providers';
import { VcknotsOptions } from '../vcknots.options';
export type ExtensionRegistry = {
    weave<T extends Provider>(provider: T): T;
};
export declare const initializeExtensionRegistry: (options?: VcknotsOptions) => ExtensionRegistry;
