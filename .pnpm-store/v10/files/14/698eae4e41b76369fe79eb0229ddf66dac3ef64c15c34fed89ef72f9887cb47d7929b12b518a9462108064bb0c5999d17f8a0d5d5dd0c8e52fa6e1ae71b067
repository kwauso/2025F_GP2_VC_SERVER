"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vcknots = void 0;
const authz_flows_1 = require("./authz.flows");
const issuer_flows_1 = require("./issuer.flows");
const vcknots_context_1 = require("./vcknots.context");
const verifier_flows_1 = require("./verifier.flows");
const vcknots = (options) => {
    const context = (0, vcknots_context_1.initializeContext)(options);
    return {
        issuer: (0, issuer_flows_1.initializeIssuerFlow)(context),
        verifier: (0, verifier_flows_1.initializeVerifierFlow)(context),
        authz: (0, authz_flows_1.initializeAuthzFlow)(context),
    };
};
exports.vcknots = vcknots;
//# sourceMappingURL=vcknots.js.map