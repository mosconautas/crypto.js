import { decode, sign, verify } from "jsonwebtoken";
import type { IJsonWebToken, IJsonWebTokenEncoder, IJsonWebTokenVerifier, Payload } from "../json-web-token";

export class JsonWebToken implements IJsonWebToken {
    public static readonly instance = new JsonWebToken();

    public async decode<T>(token: string): Promise<Payload<T> | null> {
        return decode(token) as Payload<T>;
    }

    public async encode(options: IJsonWebTokenEncoder.IOptions): Promise<string> {
        return sign(options.payload, options.secret, options.options);
    }

    public async verify<T>(options: IJsonWebTokenVerifier.IOptions): Promise<Payload<T> | null> {
        try {
            return verify(options.token, options.secret, options.options) as unknown as Payload<T>;
        } catch (error) {
            return null;
        }
    }
}
