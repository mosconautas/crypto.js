import { CamelCaseConverter } from "@mosconautas/text";
import { createHash, randomUUID } from "node:crypto";
import type { IIdentify } from "../identifier";

export class Guid implements IIdentify {
    public static readonly instance: Guid = new Guid();

    public uuid(): string {
        return randomUUID();
    }

    public uid(length = 28): string {
        return Array.from({ length: Math.min(28, Math.max(20, length)) })
            .map(() => Guid.Characters[Math.floor(Math.random() * Guid.Characters.length)])
            .join("");
    }

    public isUuid(value: string): boolean {
        return Guid.PatternUuid.test(value);
    }

    public isUid(value: string): boolean {
        return Guid.PatternUid.test(value);
    }

    public byString(value: string): string {
        const buffer = Buffer.from(CamelCaseConverter.instance.convert(value));

        const hash = createHash("sha1").update(buffer).digest();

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
    export const Characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    export const UidEmpty: string = "0000000000000000000000000000";
    export const UuidEmpty: string = "00000000-0000-0000-0000-000000000000";

    export const PatternUid: RegExp = /^([0-9a-zA-Z]{20,28})$/i;
    export const PatternUuid: RegExp = /^([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i;

    export const uid = Guid.instance.uid;
    export const uuid = Guid.instance.uuid;
    export const isUid = Guid.instance.isUid;
    export const isUuid = Guid.instance.isUuid;
    export const byString = Guid.instance.byString;
}
