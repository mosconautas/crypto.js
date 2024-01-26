import { compactVerify, importX509 } from "jose";
import type { IJsonWebSignature } from "../json-web-signature";

export class JoseJsonWebSignature implements IJsonWebSignature {
    public static readonly instance = new JoseJsonWebSignature();

    public async decode<T = any>(token: string): Promise<T> {
        const { payload } = await compactVerify(token, async (protectedHeader, _token) => {
            const x5c = protectedHeader.x5c;

            if (!x5c || !Array.isArray(x5c) || x5c.length === 0) {
                throw new Error("x5c header parameter missing");
            }

            const [x509] = x5c.map((c) => `-----BEGIN CERTIFICATE-----\n${c}\n-----END CERTIFICATE-----`);

            return await importX509(x509, "ES256");
        });

        return JSON.parse(new TextDecoder().decode(payload));
    }
}
