import { VerifierSignatureKeyProvider } from './provider.types';
import { WithProviderRegistry } from './provider.registry';
export type VerifierSignatureKeyProviderOptions = {
    alg?: string;
};
export declare const verifierSignatureKey: (options?: VerifierSignatureKeyProviderOptions) => VerifierSignatureKeyProvider & WithProviderRegistry;
