import { AuthzSignatureKeyStoreProvider } from '../provider.types';
export declare const inMemoryAuthzSignatureKeyStore: (option?: {
    key_alg?: string;
}) => AuthzSignatureKeyStoreProvider;
