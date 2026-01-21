import { z } from 'zod';
import { DeepPartialUnknown } from './type.utils';
export declare enum GrantType {
    PreAuthorizedCode = "urn:ietf:params:oauth:grant-type:pre-authorized_code",
    AuthorizationCode = "authorization_code"
}
declare const preAuthorizedCodeTokenRequestSchema: z.ZodObject<{
    grant_type: z.ZodLiteral<GrantType.PreAuthorizedCode>;
    'pre-authorized_code': z.core.$ZodBranded<z.ZodString, "PreAuthorizedCode">;
    tx_code: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const authorizationCodeTokenRequestSchema: z.ZodObject<{
    grant_type: z.ZodLiteral<GrantType.AuthorizationCode>;
    code: z.ZodString;
    redirect_uri: z.ZodOptional<z.ZodString>;
    code_verifier: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const tokenResponseSchema: z.ZodObject<{
    access_token: z.ZodString;
    token_type: z.ZodString;
    expires_in: z.ZodNumber;
    refresh_token: z.ZodOptional<z.ZodString>;
    scope: z.ZodOptional<z.ZodString>;
    c_nonce: z.ZodOptional<z.ZodString>;
    c_nonce_expires_in: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export type TokenRequest = z.infer<typeof tokenRequestSchema>;
export type TokenRequestAuthorizationCode = z.infer<typeof authorizationCodeTokenRequestSchema>;
export declare const TokenRequestAuthorizationCode: {
    (value?: DeepPartialUnknown<TokenRequestAuthorizationCode>): {
        grant_type: GrantType.AuthorizationCode;
        code: string;
        redirect_uri?: string | undefined;
        code_verifier?: string | undefined;
    };
    schema: z.ZodObject<{
        grant_type: z.ZodLiteral<GrantType.AuthorizationCode>;
        code: z.ZodString;
        redirect_uri: z.ZodOptional<z.ZodString>;
        code_verifier: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
export type TokenRequestPreAuthorizedCode = z.infer<typeof preAuthorizedCodeTokenRequestSchema>;
export declare const TokenRequestPreAuthorizedCode: (value?: DeepPartialUnknown<TokenRequestPreAuthorizedCode>) => {
    grant_type: GrantType.PreAuthorizedCode;
    'pre-authorized_code': string & z.core.$brand<"PreAuthorizedCode">;
    tx_code?: string | undefined;
};
declare const tokenRequestSchema: z.ZodUnion<[z.ZodObject<{
    grant_type: z.ZodLiteral<GrantType.AuthorizationCode>;
    code: z.ZodString;
    redirect_uri: z.ZodOptional<z.ZodString>;
    code_verifier: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    grant_type: z.ZodLiteral<GrantType.PreAuthorizedCode>;
    'pre-authorized_code': z.core.$ZodBranded<z.ZodString, "PreAuthorizedCode">;
    tx_code: z.ZodOptional<z.ZodString>;
}, z.core.$strip>]>;
export declare const TokenRequest: {
    (value?: DeepPartialUnknown<TokenRequest>): {
        grant_type: GrantType.PreAuthorizedCode;
        'pre-authorized_code': string & z.core.$brand<"PreAuthorizedCode">;
        tx_code?: string | undefined;
    } | {
        grant_type: GrantType.AuthorizationCode;
        code: string;
        redirect_uri?: string | undefined;
        code_verifier?: string | undefined;
    };
    schema: z.ZodUnion<[z.ZodObject<{
        grant_type: z.ZodLiteral<GrantType.AuthorizationCode>;
        code: z.ZodString;
        redirect_uri: z.ZodOptional<z.ZodString>;
        code_verifier: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        grant_type: z.ZodLiteral<GrantType.PreAuthorizedCode>;
        'pre-authorized_code': z.core.$ZodBranded<z.ZodString, "PreAuthorizedCode">;
        tx_code: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>]>;
};
export type TokenResponse = z.infer<typeof tokenResponseSchema>;
export declare const TokenResponse: {
    (value?: {
        access_token?: string;
        token_type?: string;
        expires_in?: number;
        refresh_token?: string;
        scope?: string;
        c_nonce?: string;
        c_nonce_expires_in?: number;
    }): {
        access_token: string;
        token_type: string;
        expires_in: number;
        refresh_token?: string | undefined;
        scope?: string | undefined;
        c_nonce?: string | undefined;
        c_nonce_expires_in?: number | undefined;
    };
    schema: z.ZodObject<{
        access_token: z.ZodString;
        token_type: z.ZodString;
        expires_in: z.ZodNumber;
        refresh_token: z.ZodOptional<z.ZodString>;
        scope: z.ZodOptional<z.ZodString>;
        c_nonce: z.ZodOptional<z.ZodString>;
        c_nonce_expires_in: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
};
export {};
