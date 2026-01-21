import { ExtensionRegistry } from './extensions/extension.registry';
import { ProviderRegistry } from './providers/provider.registry';
import { VcknotsOptions } from './vcknots.options';
export type VcknotsContext = {
    options?: VcknotsOptions;
    providers: ProviderRegistry;
    extensions: ExtensionRegistry;
};
export declare const initializeContext: (options?: VcknotsOptions) => VcknotsContext;
