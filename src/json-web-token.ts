import type { Jwt, JwtPayload, Secret, SignOptions, VerifyOptions } from "jsonwebtoken";

export type Payload<T = object> = JwtPayload & Jwt & T;

export interface IJsonWebTokenDecoder {
    decode<T = any>(token: string): Promise<Payload<T> | null>;
}

export interface IJsonWebTokenEncoder {
    encode(options: IJsonWebTokenEncoder.IOptions): Promise<string>;
}

export namespace IJsonWebTokenEncoder {
    export interface IOptions {
        payload: Payload;
        secret: Secret;
        options?: SignOptions;
    }
}

export interface IJsonWebTokenVerifier {
    verify<T = object>(options: IJsonWebTokenVerifier.IOptions): Promise<Payload<T> | null>;
}

export namespace IJsonWebTokenVerifier {
    export interface IOptions {
        token: string;
        secret: string;
        options?: VerifyOptions;
    }
}

export interface IJsonWebToken extends IJsonWebTokenDecoder, IJsonWebTokenEncoder {}
