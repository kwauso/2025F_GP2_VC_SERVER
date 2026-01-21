"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.holderBinding = void 0;
const vcknots_error_1 = require("../errors/vcknots.error");
const node_crypto_1 = require("node:crypto");
const provider_utils_1 = require("./provider.utils");
const provider_registry_1 = require("./provider.registry");
const holderBinding = () => {
    return {
        kind: 'holder-binding-provider',
        name: 'default-holder-binding-provider',
        single: true,
        ...provider_registry_1.withProviderRegistry,
        async verify(credentials, publicKey) {
            for (const vc of credentials) {
                if (!vc.credentialSubject) {
                    throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL', {
                        message: `Missing credentialSubject in VC: ${vc.id}`,
                    });
                }
                if (!vc.credentialSubject.id) {
                    throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL', {
                        message: `Missing credentialSubject.id in VC: ${vc.id}`,
                    });
                }
                const didSplit = vc.credentialSubject.id.split(':');
                if (didSplit.length < 3 || didSplit[0] !== 'did') {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: `Invalid DID format: ${vc.credentialSubject.id}`,
                    });
                }
                const didProvider$ = this.providers.get('did-provider');
                if (!didProvider$ || didProvider$.length === 0) {
                    throw (0, vcknots_error_1.raise)('INVALID_PROOF', {
                        message: 'No kid or unsupported did type detected.',
                    });
                }
                const didProvider = (0, provider_utils_1.selectProvider)(didProvider$, didSplit[1]);
                const didDoc = await didProvider.resolveDid(vc.credentialSubject.id);
                if (!didDoc || !didDoc.verificationMethod) {
                    throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL', {
                        message: `Cannot resolve DID: ${vc.credentialSubject.id}`,
                    });
                }
                let success = false;
                for (const vm of didDoc.verificationMethod) {
                    if (!vm.publicKeyJwk) {
                        throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL', {
                            message: `Missing publicKeyJwk in DID: ${vc.credentialSubject.id}`,
                        });
                    }
                    function convertJwkToPem(jwk) {
                        const key = (0, node_crypto_1.createPublicKey)({ key: jwk, format: 'jwk' });
                        const e = key.export({ format: 'pem', type: 'spki' });
                        return e.toString();
                    }
                    const subPubKey = convertJwkToPem(vm.publicKeyJwk);
                    const _pubKeyBase64 = convertJwkToPem(publicKey);
                    if (_pubKeyBase64 === subPubKey) {
                        success = true;
                        break;
                    }
                }
                if (!success) {
                    throw (0, vcknots_error_1.err)('INVALID_CREDENTIAL', {
                        message: `Binding verification failed for VC: ${vc.id}`,
                    });
                }
            }
            return true;
        },
    };
};
exports.holderBinding = holderBinding;
//# sourceMappingURL=holder-binding.provider.js.map