export declare const server: import("./server.js").McpServerManifest;
export declare function runDemo(): Promise<{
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
    received: import("./tools/main.tool.js").readSecretInput;
    timestamp: string;
}>;
