export interface IJsonWebSignatureDecoder {
    decode(jws: string): Promise<string>;
}

export interface IJsonWebSignature extends IJsonWebSignatureDecoder {}
