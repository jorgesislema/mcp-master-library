export declare function maskSecretValue(value: string, maskOutput?: boolean): string;
export declare function buildSecretAccessPolicy(secretName: string): {
    secretName: string;
    maskedByDefault: boolean;
    auditRequired: boolean;
    metadataOnlyAllowed: boolean;
};
