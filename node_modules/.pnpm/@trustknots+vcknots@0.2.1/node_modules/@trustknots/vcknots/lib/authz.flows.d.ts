import { AuthorizationServerIssuer, AuthorizationServerMetadata } from './authorization-server.types';
import { GrantType, TokenRequest } from './token-request.types';
import { VcknotsContext } from './vcknots.context';
type TokenRequestOptions = {
    [GrantType.AuthorizationCode]: {};
    [GrantType.PreAuthorizedCode]: {
        ttlSec?: number;
        c_nonce_expire_in?: number;
    };
};
export type AuthzFlow = {
    findAuthzServerMetadata(issuer: AuthorizationServerIssuer): Promise<AuthorizationServerMetadata | null>;
    createAuthzServerMetadata(metadata: AuthorizationServerMetadata, options?: {
        alg?: 'ES256';
    }): Promise<void>;
    createAccessToken<T extends GrantType>(authz: AuthorizationServerIssuer, tokenRequest: TokenRequest, options?: TokenRequestOptions[T]): Promise<Object>;
    verifyAccessToken(authz: AuthorizationServerIssuer, accessToken: string): Promise<boolean>;
};
export declare const initializeAuthzFlow: (context: VcknotsContext) => AuthzFlow;
export { AuthorizationServerIssuer, AuthorizationServerMetadata, } from './authorization-server.types';
export { TokenRequest as AuthzTokenRequest } from './token-request.types';
