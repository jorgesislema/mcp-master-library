import { buildSecretAccessPolicy, maskSecretValue } from '../policy.js';
export async function readSecret(input = {}) {
    const secretName = input.secretName ?? 'demo/connection-string';
    const maskOutput = input.maskOutput ?? true;
    const rawValue = 'demo-secret-value';
    const resolvedValue = maskSecretValue(rawValue, maskOutput);
    const policy = buildSecretAccessPolicy(secretName);
    return {
        ok: true,
        tool: 'readSecret',
        module: 'mcp-vault',
        category: '11-security',
        description: 'Secret retrieval from secure stores',
        provider: input.provider ?? 'key-vault',
        secretName,
        value: resolvedValue,
        policy: {
            ...policy,
            purpose: 'resolved for downstream MCP use'
        },
        received: input,
        timestamp: new Date().toISOString(),
    };
}
export const mainTool = {
    id: 'mcp-vault.readSecret',
    description: 'Secret retrieval from secure stores',
    run: readSecret,
};
