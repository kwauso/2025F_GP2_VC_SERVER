import { AuthzFlow } from './authz.flows';
import { IssuerFlow } from './issuer.flows';
import { VcknotsOptions } from './vcknots.options';
import { VerifierFlow } from './verifier.flows';
export type Vcknots = {
    issuer: IssuerFlow;
    verifier: VerifierFlow;
    authz: AuthzFlow;
};
export declare const vcknots: (options?: VcknotsOptions) => Vcknots;
