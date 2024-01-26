export interface IIdentify
    extends IUidIdentifierGenerator,
        IUidIdentifierVerifier,
        IUuidIdentifierGenerator,
        IUuidIdentifierVerifier,
        IStringIdentifierGenerator {}

export interface IUidIdentifierGenerator {
    uid(): string;
}

export interface IUidIdentifierVerifier {
    isUid(value: string): boolean;
}

export interface IUuidIdentifierGenerator {
    uuid(): string;
}

export interface IUuidIdentifierVerifier {
    isUuid(value: string): boolean;
}

export interface IStringIdentifierGenerator {
    /**
     * @description Generate a unique identifier from a string, but value is normalized by snack case. Then, assents and special characters are removed.
     * @param value The string to be converted to a unique identifier.
     * @returns A unique identifier.
     * @example
     * const identifier = Guid.byString("Hello World!");
     *
     * console.log(identifier); // Output: 5395ebfd-174b-4a56-97e6-f409dfbb3e06
     */
    byString(value: string): string;
}
