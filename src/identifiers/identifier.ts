import { IIdentifier } from "../identifier";
import { Cuid } from "./cuid";
import { Guid } from "./guid";
import { HashId } from "./hash-id";
import { Ksuid } from "./ksuid";
import { NanoId } from "./nano-id";
import { Ulid } from "./ulid";

export class Identifier implements IIdentifier {
    public static readonly instance: Identifier = new Identifier();

    public ulid(timeInMs?: number): string {
        return Ulid.instance.ulid(timeInMs);
    }

    public uuid(version?: 1 | 3 | 4 | 5 | 6 | 7, value?: string | Uint8Array, namespace?: "url" | "dns"): string {
        return Guid.instance.uuid(version, value, namespace);
    }

    public cuid(): string {
        return Cuid.instance.cuid();
    }

    public slug(): string {
        return Cuid.instance.slug();
    }

    public ksuid(dateOrtimeInMs?: Date | number): string {
        return Ksuid.instance.ksuid(dateOrtimeInMs);
    }

    public nano(size?: number): string {
        return NanoId.instance.nano(size);
    }

    public snowflake(): string {
        throw new Error("Method not implemented.");
    }

    public hash(string: string, encode: "md5" | "sha-1" | "sha-256"): string {
        return HashId.instance.hash(string, encode);
    }

    public byString(value: string): string {
        return Guid.instance.byString(value);
    }
}
