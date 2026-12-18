export interface readSecretInput {
    query?: string;
    target?: string;
    provider?: string;
    secretName?: string;
    maskOutput?: boolean;
}
export declare function readSecret(input?: readSecretInput): Promise<{
    ok: boolean;
    tool: string;
    module: string;
    category: string;
    description: string;
    provider: string;
    secretName: string;
    value: string;
    policy: {
        purpose: string;
        secretName: string;
        maskedByDefault: boolean;
        auditRequired: boolean;
        metadataOnlyAllowed: boolean;
    };
    received: readSecretInput;
    timestamp: string;
}>;
export declare const mainTool: {
    id: string;
    description: string;
    run: typeof readSecret;
};
