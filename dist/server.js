import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { initializeContext } from '@trustknots/vcknots';
import { CredentialConfigurationId, CredentialIssuer, CredentialIssuerMetadata, CredentialRequest, initializeIssuerFlow, } from '@trustknots/vcknots/issuer';
import { AuthzTokenRequest, AuthorizationServerIssuer, AuthorizationServerMetadata, initializeAuthzFlow, } from '@trustknots/vcknots/authz';
import fs from 'node:fs';
import path from 'node:path';
import { decodeProtectedHeader, decodeJwt } from 'jose';
const PORT = Number.parseInt(process.env.PORT ?? '8080', 10);
const BASE_URL = process.env.BASE_URL ?? `http://localhost:${PORT}`;
const SKIP_PROOF_VERIFICATION = process.env.SKIP_PROOF_VERIFICATION === 'true';
const app = new Hono();
// Custom proof provider that skips signature verification (for development/testing only)
// WARNING: This bypasses security - use only for development/testing!
const skipProofVerificationProvider = () => {
    // Create a mock provider registry that will be set later
    const mockProviderRegistry = {
        get: () => {
            throw new Error('Provider registry not initialized');
        },
        select: () => {
            throw new Error('Provider registry not initialized');
        },
    };
    return {
        kind: 'credential-proof-provider',
        name: 'skip-proof-verification-provider',
        single: false,
        providers: mockProviderRegistry,
        canHandle: (_proofType) => true,
        async verifyProof(proof) {
            console.warn('[SKIP_PROOF_VERIFICATION] ⚠️  Proof signature verification is SKIPPED (development mode only)');
            try {
                const header = decodeProtectedHeader(proof);
                const payload = decodeJwt(proof);
                console.log('[SKIP_PROOF_VERIFICATION] Proof JWT decoded (without signature verification):');
                console.log('[SKIP_PROOF_VERIFICATION] Header:', JSON.stringify(header, null, 2));
                console.log('[SKIP_PROOF_VERIFICATION] Payload:', JSON.stringify(payload, null, 2));
                // Return proof structure without actual signature verification
                return {
                    header: {
                        alg: typeof header.alg === 'string' ? header.alg : 'ES256',
                        typ: typeof header.typ === 'string' ? header.typ : undefined,
                        kid: typeof header.kid === 'string' ? header.kid : undefined,
                        jwk: header.jwk,
                        x5c: Array.isArray(header.x5c) ? header.x5c : undefined,
                        trust_chain: Array.isArray(header.trust_chain) ? header.trust_chain : undefined,
                    },
                    payload: {
                        iss: typeof payload.iss === 'string' ? payload.iss : undefined,
                        aud: payload.aud,
                        iat: typeof payload.iat === 'number' ? payload.iat : undefined,
                        nonce: typeof payload.nonce === 'string' ? payload.nonce : undefined,
                    },
                };
            }
            catch (e) {
                console.error('[SKIP_PROOF_VERIFICATION] Failed to decode proof JWT:', e);
                throw e;
            }
        },
    };
};
const context = initializeContext({
    debug: process.env.NODE_ENV !== 'production',
    providers: SKIP_PROOF_VERIFICATION
        ? [skipProofVerificationProvider()]
        : undefined,
});
if (SKIP_PROOF_VERIFICATION) {
    console.warn('⚠️  WARNING: Proof signature verification is DISABLED');
    console.warn('⚠️  This should ONLY be used for development/testing purposes');
    console.warn('⚠️  Set SKIP_PROOF_VERIFICATION=false to enable verification');
}
const issuerFlow = initializeIssuerFlow(context);
const authzFlow = initializeAuthzFlow(context);
function readJsonFile(filePath) {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
}
function handleError(err) {
    if (err instanceof Error)
        return { error: err.name, error_description: err.message };
    return { error: 'UNKNOWN_ERROR', error_description: String(err) };
}
async function initializeMetadata(baseUrl) {
    const issuerId = CredentialIssuer(baseUrl);
    const issuerMetadataConfigRaw = readJsonFile(path.resolve(process.cwd(), 'samples/issuer_metadata.json'));
    const authorizationMetadataConfigRaw = readJsonFile(path.resolve(process.cwd(), 'samples/authorization_metadata.json'));
    const issuerMetadata = CredentialIssuerMetadata({
        ...issuerMetadataConfigRaw,
        credential_issuer: issuerId,
        authorization_servers: [baseUrl],
        credential_endpoint: `${baseUrl}/issue/credentials`,
        batch_credential_endpoint: `${baseUrl}/issue/batch_credential`,
        deferred_credential_endpoint: `${baseUrl}/issue/deferred_credential`,
    });
    const authzMetadata = AuthorizationServerMetadata({
        ...authorizationMetadataConfigRaw,
        issuer: AuthorizationServerIssuer(baseUrl),
        authorization_endpoint: `${baseUrl}/issue/authorize`,
        token_endpoint: `${baseUrl}/issue/token`,
    });
    // Initialize / save metadata (+ generates keys in default provider store)
    await issuerFlow.createIssuerMetadata(issuerMetadata);
    await authzFlow.createAuthzServerMetadata(authzMetadata);
}
// --- Well-known endpoints ---
app.get('/.well-known/openid-credential-issuer', async (c) => {
    console.log('[GET /.well-known/openid-credential-issuer] Request received');
    try {
        const issuer = CredentialIssuer(BASE_URL);
        console.log('[GET /.well-known/openid-credential-issuer] Issuer:', issuer);
        const metadata = await issuerFlow.findIssuerMetadata(issuer);
        if (!metadata) {
            console.warn('[GET /.well-known/openid-credential-issuer] Metadata not found');
            return c.notFound();
        }
        console.log('[GET /.well-known/openid-credential-issuer] Success: metadata returned');
        return c.json(metadata);
    }
    catch (err) {
        console.error('[GET /.well-known/openid-credential-issuer] Error:', err);
        const errorResponse = handleError(err);
        console.error('[GET /.well-known/openid-credential-issuer] Error response:', JSON.stringify(errorResponse, null, 2));
        return c.json(errorResponse, 400);
    }
});
app.get('/.well-known/oauth-authorization-server', async (c) => {
    console.log('[GET /.well-known/oauth-authorization-server] Request received');
    try {
        const authz = AuthorizationServerIssuer(BASE_URL);
        console.log('[GET /.well-known/oauth-authorization-server] Authz server:', authz);
        const metadata = await authzFlow.findAuthzServerMetadata(authz);
        if (!metadata) {
            console.warn('[GET /.well-known/oauth-authorization-server] Metadata not found');
            return c.notFound();
        }
        console.log('[GET /.well-known/oauth-authorization-server] Success: metadata returned');
        return c.json(metadata);
    }
    catch (err) {
        console.error('[GET /.well-known/oauth-authorization-server] Error:', err);
        const errorResponse = handleError(err);
        console.error('[GET /.well-known/oauth-authorization-server] Error response:', JSON.stringify(errorResponse, null, 2));
        return c.json(errorResponse, 400);
    }
});
// --- Credential Offer (pre-authorized code flow) ---
app.get('/issue/offer', async (c) => {
    console.log('[GET /issue/offer] Request received');
    try {
        const issuer = CredentialIssuer(BASE_URL);
        console.log('[GET /issue/offer] Issuer:', issuer);
        const offer = await issuerFlow.offerCredential(issuer, [CredentialConfigurationId('MyCredential')], { usePreAuth: true });
        console.log('[GET /issue/offer] Offer generated:', JSON.stringify(offer, null, 2));
        const scheme = `openid-credential-offer://?credential_offer=${encodeURIComponent(JSON.stringify(offer))}`;
        console.log('[GET /issue/offer] Success: offer and scheme returned');
        return c.json({ offer, scheme });
    }
    catch (err) {
        console.error('[GET /issue/offer] Error:', err);
        const errorResponse = handleError(err);
        console.error('[GET /issue/offer] Error response:', JSON.stringify(errorResponse, null, 2));
        return c.json(errorResponse, 400);
    }
});
// --- Token endpoint (pre-authorized code) ---
app.post('/issue/token', async (c) => {
    try {
        // Wallets typically send x-www-form-urlencoded
        const body = await c.req.parseBody();
        console.log('[POST /issue/token] Request body:', JSON.stringify(body, null, 2));
        console.log('[POST /issue/token] Content-Type:', c.req.header('content-type'));
        const tokenRequest = AuthzTokenRequest(body);
        const authz = AuthorizationServerIssuer(BASE_URL);
        const token = await authzFlow.createAccessToken(authz, tokenRequest, {
            ttlSec: 60 * 60,
            c_nonce_expire_in: 5 * 60 * 1000,
        });
        console.log('[POST /issue/token] Success: token issued');
        return c.json(token);
    }
    catch (err) {
        console.error('[POST /issue/token] Error:', err);
        const errorResponse = handleError(err);
        console.error('[POST /issue/token] Error response:', JSON.stringify(errorResponse, null, 2));
        return c.json(errorResponse, 400);
    }
});
// --- Credential issuance endpoint ---
app.post('/issue/credentials', async (c) => {
    console.log('[POST /issue/credentials] Request received');
    try {
        const authz = AuthorizationServerIssuer(BASE_URL);
        const authHeader = c.req.header('authorization') ?? c.req.header('Authorization');
        const token = authHeader?.startsWith('Bearer ') ? authHeader.slice('Bearer '.length) : undefined;
        console.log('[POST /issue/credentials] Authorization header present:', !!authHeader);
        console.log('[POST /issue/credentials] Token present:', !!token);
        if (!token) {
            console.warn('[POST /issue/credentials] Missing Bearer token');
            return c.json({ error: 'invalid_token', error_description: 'Missing Bearer token' }, 401);
        }
        const ok = await authzFlow.verifyAccessToken(authz, token);
        console.log('[POST /issue/credentials] Token verification result:', ok);
        if (!ok) {
            console.warn('[POST /issue/credentials] Invalid access token');
            return c.json({ error: 'invalid_token', error_description: 'Invalid access token' }, 401);
        }
        const json = await c.req.json();
        console.log('[POST /issue/credentials] Request body:', JSON.stringify(json, null, 2));
        console.log('[POST /issue/credentials] Content-Type:', c.req.header('content-type'));
        // Extract and log proof information before validation
        if (json.proof) {
            console.log('[POST /issue/credentials] Proof type:', json.proof.proof_type);
            if (json.proof.jwt) {
                try {
                    // Decode JWT header and payload to extract verification details
                    const proofHeader = decodeProtectedHeader(json.proof.jwt);
                    console.log('[POST /issue/credentials] Proof JWT header:', JSON.stringify(proofHeader, null, 2));
                    if (proofHeader.kid) {
                        console.log('[POST /issue/credentials] Proof kid (DID):', proofHeader.kid);
                        const didParts = proofHeader.kid.split(':');
                        if (didParts.length >= 2) {
                            console.log('[POST /issue/credentials] DID method:', didParts[1]);
                        }
                    }
                    if (proofHeader.alg) {
                        console.log('[POST /issue/credentials] Proof signature algorithm:', proofHeader.alg);
                    }
                    // Decode payload to check aud, iat, nonce, etc.
                    const proofPayload = decodeJwt(json.proof.jwt);
                    console.log('[POST /issue/credentials] Proof JWT payload:', JSON.stringify({
                        aud: proofPayload.aud,
                        iat: proofPayload.iat,
                        iss: proofPayload.iss,
                        nonce: proofPayload.nonce,
                    }, null, 2));
                    console.log('[POST /issue/credentials] Starting proof verification (DID resolution and signature verification)...');
                }
                catch (e) {
                    console.warn('[POST /issue/credentials] Failed to decode proof JWT:', e);
                    if (e instanceof Error) {
                        console.warn('[POST /issue/credentials] Decode error message:', e.message);
                    }
                }
            }
            else {
                console.warn('[POST /issue/credentials] Proof object found but jwt field is missing');
            }
        }
        else {
            console.warn('[POST /issue/credentials] No proof found in request');
        }
        const credentialRequest = CredentialRequest(json);
        const issuer = CredentialIssuer(BASE_URL);
        const issued = await issuerFlow.issueCredential(issuer, credentialRequest, {
            alg: 'ES256',
            claims: {
                name: 'Alice',
                from: 'Wonderland',
                issued_at: new Date().toISOString(),
            },
        });
        console.log('[POST /issue/credentials] Success: credential issued and proof verified');
        console.log('[POST /issue/credentials] Issued VC:', JSON.stringify(issued, null, 2));
        // Decode and log the VC JWT payload if it's a JWT string
        if (typeof issued === 'string') {
            try {
                const vcPayload = decodeJwt(issued);
                console.log('[POST /issue/credentials] VC JWT Payload:', JSON.stringify(vcPayload, null, 2));
                if (vcPayload.vc) {
                    console.log('[POST /issue/credentials] VC Content:', JSON.stringify(vcPayload.vc, null, 2));
                }
            }
            catch (e) {
                console.warn('[POST /issue/credentials] Failed to decode VC JWT:', e);
            }
        }
        return c.json(issued);
    }
    catch (err) {
        console.error('[POST /issue/credentials] Error occurred:', err);
        // Enhanced error logging for proof verification failures
        if (err instanceof Error) {
            const errorName = err.name;
            const errorMessage = err.message;
            console.error('[POST /issue/credentials] Error name:', errorName);
            console.error('[POST /issue/credentials] Error message:', errorMessage);
            // Check for proof-related errors
            const isProofError = errorName === 'INVALID_PROOF' ||
                errorMessage.includes('proof') ||
                errorMessage.includes('Proof') ||
                errorMessage.includes('INVALID_PROOF') ||
                errorMessage.includes('Failed to verify Proof') ||
                errorMessage.includes('Unsupported Proof') ||
                errorMessage.includes('DID') ||
                errorMessage.includes('did:');
            if (isProofError) {
                console.error('[POST /issue/credentials] ===== Proof Verification Error Details =====');
                console.error('[POST /issue/credentials] Error type: Proof verification failure');
                console.error('[POST /issue/credentials] This error typically occurs when:');
                console.error('[POST /issue/credentials]   1. Proof JWT signature is invalid');
                console.error('[POST /issue/credentials]   2. DID cannot be resolved');
                console.error('[POST /issue/credentials]   3. Public key cannot be extracted from DID document');
                console.error('[POST /issue/credentials]   4. Proof JWT payload is invalid (missing aud, iat, etc.)');
                console.error('[POST /issue/credentials]   5. JWK encoding mismatch (x, y coordinates)');
                // Try to extract additional context from error
                if ('cause' in err && err.cause) {
                    console.error('[POST /issue/credentials] Error cause:', err.cause);
                    if (err.cause instanceof Error) {
                        console.error('[POST /issue/credentials] Cause message:', err.cause.message);
                        console.error('[POST /issue/credentials] Cause stack:', err.cause.stack);
                    }
                }
                // Log stack trace for debugging
                if (err.stack) {
                    console.error('[POST /issue/credentials] Error stack:', err.stack);
                }
                console.error('[POST /issue/credentials] ===========================================');
            }
            else if (errorName === 'INVALID_CREDENTIAL_REQUEST' || errorMessage.includes('credential request')) {
                console.error('[POST /issue/credentials] Credential request validation failed');
                console.error('[POST /issue/credentials] Check if proof object is properly formatted');
            }
        }
        else {
            console.error('[POST /issue/credentials] Unknown error type:', typeof err);
            console.error('[POST /issue/credentials] Error value:', String(err));
        }
        const errorResponse = handleError(err);
        console.error('[POST /issue/credentials] Error response:', JSON.stringify(errorResponse, null, 2));
        return c.json(errorResponse, 400);
    }
});
// Basic healthcheck
app.get('/', (c) => {
    console.log('[GET /] Healthcheck request received');
    return c.json({
        ok: true,
        base_url: BASE_URL,
        endpoints: [
            '/.well-known/openid-credential-issuer',
            '/.well-known/oauth-authorization-server',
            '/issue/offer',
            '/issue/token',
            '/issue/credentials',
        ],
    });
});
await initializeMetadata(BASE_URL);
serve({ fetch: app.fetch, port: PORT }, (info) => {
    // eslint-disable-next-line no-console
    console.log(`VC issuer server running: ${BASE_URL} (listening on :${info.port})`);
});
//# sourceMappingURL=server.js.map