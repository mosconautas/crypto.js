export interface IJsonWebSignatureDecoder {
    decode<T = any>(jws: string): Promise<T>;
}

export interface IJsonWebSignature extends IJsonWebSignatureDecoder {}
