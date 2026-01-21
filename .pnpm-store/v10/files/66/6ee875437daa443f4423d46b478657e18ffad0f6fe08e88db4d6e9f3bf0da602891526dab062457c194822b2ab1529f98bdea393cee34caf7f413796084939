import { WithProviderRegistry } from './provider.registry';
import { CredentialProofProvider } from './provider.types';
export type CredentialProofProviderOptions = {
    usePreAuth: false;
    clientId?: string;
    credentialIssuer: string;
} | {
    usePreAuth: true;
    credentialIssuer: string;
};
export declare const credentialProofJWT: (options?: CredentialProofProviderOptions) => CredentialProofProvider & WithProviderRegistry;
