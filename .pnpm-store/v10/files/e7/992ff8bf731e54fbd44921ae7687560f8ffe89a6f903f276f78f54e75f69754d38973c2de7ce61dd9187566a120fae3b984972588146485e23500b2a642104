import { AuthorizationRequest } from './authorization-request.types';
import { AuthorizationResponse } from './authorization-response.types';
import { ClientId } from './client-id.types';
import { Dcql } from './dcql.type';
import { PresentationExchange } from './presentation-exchange.types';
import { DeepPartialUnknown } from './type.utils';
import { VcknotsContext } from './vcknots.context';
import { VerifierMetadata } from './verifier-metadata.types';
import { RequestObjectId } from './request-object-id.types';
import { Certificate, JwkTmp } from './signature-key.types';
import { ClientIdentifier } from './client-id-scheme.types';
type CreateVerifierMetadataOptionsBase = {
    format: 'pem' | 'jwk';
    alg: string;
    kid?: string;
};
type CreateVerifierMetadataOptionsWithCert = CreateVerifierMetadataOptionsBase & {
    privateKey: string | JwkTmp;
    certificate: string | string[];
};
type CreateVerifierMetadataOptionsWithPubKey = CreateVerifierMetadataOptionsBase & {
    privateKey: string | JwkTmp;
    publicKey: string | JwkTmp;
};
export type CreateVerifierMetadataOptions = CreateVerifierMetadataOptionsWithPubKey | CreateVerifierMetadataOptionsWithCert;
export type CreateAuthzRequestOptions = {
    state?: string;
    scope?: string;
    response_uri?: string;
    base_url?: string;
    request_uri?: string;
    transaction_data?: {
        type: string;
        transaction_data_hashes_alg?: string[];
    };
};
export type FindRequestObjectOptions = {
    alg?: string;
};
export type VerifierFlow = {
    findVerifierCertificate: (id: ClientId) => Promise<Certificate | null>;
    createVerifierMetadata(verifierId: ClientId, metadata: VerifierMetadata, options?: CreateVerifierMetadataOptions): Promise<void>;
    createAuthzRequest(verifierId: ClientId, response_type: 'vp_token', client_id: ClientIdentifier, response_mode: 'direct_post' | 'query' | 'fragment' | 'dc_api.jwt' | 'dc_api', query: DeepPartialUnknown<PresentationExchange> | DeepPartialUnknown<Dcql>, isRequestUri: boolean, options: CreateAuthzRequestOptions): Promise<AuthorizationRequest>;
    findRequestObject(verifierId: ClientId, objectId: RequestObjectId, options?: FindRequestObjectOptions): Promise<string>;
    verifyPresentations: (id: ClientId, response: AuthorizationResponse) => Promise<void>;
};
export declare const initializeVerifierFlow: (context: VcknotsContext) => VerifierFlow;
export { VerifierMetadata } from './verifier-metadata.types';
export { ClientId as VerifierClientId } from './client-id.types';
export { AuthorizationResponse as VerifierAuthorizationResponse } from './authorization-response.types';
export { ClientIdScheme as VerifierClientIdScheme } from './client-id-scheme.types';
export { RequestObjectId as VerifierRequestObjectId } from './request-object-id.types';
export { PresentationExchange } from './presentation-exchange.types';
export { Dcql } from './dcql.type';
export { ClientIdentifier } from './client-id-scheme.types';
