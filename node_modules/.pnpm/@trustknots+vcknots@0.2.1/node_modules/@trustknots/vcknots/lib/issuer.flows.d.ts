import { CredentialConfigurationId, CredentialIssuer, CredentialIssuerMetadata } from './credential-issuer.types';
import { CredentialOffer } from './credential-offer.types';
import { CredentialRequest } from './credential-request.types';
import { CredentialResponse } from './credential-response.types';
import { VcknotsContext } from './vcknots.context';
import { JwtVcIssuerResponse } from './jwt-vc-issuer.types';
type OfferOptions = {
    usePreAuth: false;
    state?: unknown;
} | {
    usePreAuth: true;
    txCode?: {
        inputMode?: 'numeric' | 'text';
        length?: number;
        description?: string;
    };
};
type IssueOptions = {
    alg: string;
    cnonce?: {
        c_nonce_expires_in: number;
    };
    claims?: Record<string, unknown>;
};
export type IssuerFlow = {
    findIssuerMetadata(id: CredentialIssuer): Promise<CredentialIssuerMetadata | null>;
    findJwtVcIssuerMetadata(id: CredentialIssuer): Promise<JwtVcIssuerResponse | null>;
    createIssuerMetadata(issuer: CredentialIssuerMetadata): Promise<void>;
    offerCredential(issuer: CredentialIssuer, configurations: CredentialConfigurationId[], options?: OfferOptions): Promise<CredentialOffer>;
    issueCredential(issuer: CredentialIssuer, credentialRequest: CredentialRequest, options?: IssueOptions): Promise<CredentialResponse>;
};
export declare const initializeIssuerFlow: (context: VcknotsContext) => IssuerFlow;
export { CredentialIssuer, CredentialIssuerMetadata, CredentialConfigurationId, } from './credential-issuer.types';
export { issueCredentialJwt } from './providers/issue-credential-jwt-vc-json.provider';
export { CredentialRequest } from './credential-request.types';
