export function maskSecretValue(value, maskOutput = true) {
    if (!maskOutput) {
        return value;
    }
    if (value.length <= 4) {
        return '****';
    }
    return `${value.slice(0, 2)}***${value.slice(-2)}`;
}
export function buildSecretAccessPolicy(secretName) {
    return {
        secretName,
        maskedByDefault: true,
        auditRequired: true,
        metadataOnlyAllowed: true,
    };
}
