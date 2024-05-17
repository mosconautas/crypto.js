import { CamelCaseConverter } from "@mosconautas/text";
import { createHash } from "node:crypto";
import { v1, v3, v4, v5, v6, v7, validate } from "uuid";
import type { IStringIdentifierGenerator, IUuidIdentifierGenerator, IUuidIdentifierVerifier } from "../identifier";

export class Guid implements IUuidIdentifierGenerator, IUuidIdentifierVerifier, IStringIdentifierGenerator {
    public static readonly instance: Guid = new Guid();

    public uuid(): string;
    public uuid(version: 3 | 5, value: string | Uint8Array, namespace: "url" | "dns"): string;
    public uuid(version: 1 | 4 | 6 | 7): string;
    public uuid(version?: 1 | 3 | 4 | 5 | 6 | 7, value?: string | Uint8Array, namespace?: "url" | "dns"): string;
    public uuid(version?: 1 | 3 | 4 | 5 | 6 | 7, value?: string | Uint8Array, namespace?: "url" | "dns"): string {
        switch (version) {
            case 1:
                return v1();
            case 3:
                return v3(value!, namespace === "url" ? v3.URL : v3.DNS);
            case 4:
                return v4();
            case 5:
                return v5(value!, namespace === "url" ? v5.URL : v5.DNS);
            case 6:
                return v6();
            case 7:
                return v7();
            default:
                throw new Error(`Unsupported version '${version}'`);
        }
    }

    public isUuid(uuid: string): boolean {
        return validate(uuid);
    }

    public byString(value: string): string {
        const buffer = Buffer.from(CamelCaseConverter.instance.convert(value));

        const hash = createHash("sha1").update(buffer.toString("base64"), "base64").digest();

        hash[8] = (hash[8] & 0xbf) | 0x80;
        hash[6] = (hash[6] & 0x0f) | 0x40;

        return [
            hash.subarray(0, 4).toString("hex"),
            hash.subarray(4, 6).toString("hex"),
            hash.subarray(6, 8).toString("hex"),
            hash.subarray(8, 10).toString("hex"),
            hash.subarray(10, 16).toString("hex"),
        ].join("-");
    }
}

export namespace Guid {
    export const UuidEmpty: string = "00000000-0000-0000-0000-000000000000";

    export const PatternUuid: RegExp = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;
}
