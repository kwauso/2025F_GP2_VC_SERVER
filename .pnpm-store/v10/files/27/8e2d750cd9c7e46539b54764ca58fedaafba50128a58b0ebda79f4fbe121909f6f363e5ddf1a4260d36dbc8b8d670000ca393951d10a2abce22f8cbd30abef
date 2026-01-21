"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.traceFetchedIssuer = void 0;
const traceFetchedIssuer = () => {
    return {
        on: 'issuer-store-provider.fetch',
        async intercept(original, xs) {
            const issuer = await original(xs);
            if (issuer) {
                console.log(JSON.stringify(issuer, null, '\t'));
            }
            return issuer;
        },
    };
};
exports.traceFetchedIssuer = traceFetchedIssuer;
//# sourceMappingURL=trace-fetched-issuer-example.extension.js.map