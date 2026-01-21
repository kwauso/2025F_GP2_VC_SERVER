import { z } from 'zod';
export declare const ClientIdSchemeSchema: z.ZodEnum<{
    redirect_uri: "redirect_uri";
    did: "did";
    x509_san_dns: "x509_san_dns";
    x509_san_uri: "x509_san_uri";
    https: "https";
    verifier_attestation: "verifier_attestation";
    "web-origin": "web-origin";
}>;
export type ClientIdScheme = z.infer<typeof ClientIdSchemeSchema>;
export declare const ClientIdScheme: {
    (value?: unknown): "redirect_uri" | "did" | "x509_san_dns" | "x509_san_uri" | "https" | "verifier_attestation" | "web-origin";
    schema: z.ZodEnum<{
        redirect_uri: "redirect_uri";
        did: "did";
        x509_san_dns: "x509_san_dns";
        x509_san_uri: "x509_san_uri";
        https: "https";
        verifier_attestation: "verifier_attestation";
        "web-origin": "web-origin";
    }>;
};
export type ClientIdentifier = `${ClientIdScheme}:${string}`;
export declare const ClientIdentifier: {
    (value?: unknown): ClientIdentifier;
    schema: z.ZodPipe<z.ZodString, z.ZodTransform<`redirect_uri:${string}` | `did:${string}` | `x509_san_dns:${string}` | `x509_san_uri:${string}` | `https:${string}` | `verifier_attestation:${string}` | `web-origin:${string}`, string>>;
};
