import { Identifier } from "./identifier";

export * from "./cuid";
export * from "./guid";
export * from "./hash-id";
export * from "./identifier";
export * from "./ksuid";
export * from "./nano-id";
export * from "./ulid";

export class Id {
    public readonly value: string;

    constructor(value: string) {
        this.value = value;
    }

    public equals(other: Id | string): boolean {
        if (other instanceof Id) {
            return this.value === other.value;
        }

        return this.value === other;
    }

    public toString(): string {
        return this.value;
    }

    public static generate() {
        return new Id(Identifier.instance.ulid());
    }

    public static ulid(timeInMs?: number): Id {
        return new Id(Identifier.instance.ulid(timeInMs));
    }

    public static uuid(version?: 1 | 3 | 4 | 5 | 6 | 7, value?: string | Uint8Array, namespace?: "url" | "dns"): Id {
        return new Id(Identifier.instance.uuid(version, value, namespace));
    }

    public static cuid(): Id {
        return new Id(Identifier.instance.cuid());
    }

    public static slug(): Id {
        return new Id(Identifier.instance.slug());
    }

    public static ksuid(dateOrtimeInMs?: Date | number): Id {
        return new Id(Identifier.instance.ksuid(dateOrtimeInMs));
    }

    public static nano(size?: number): Id {
        return new Id(Identifier.instance.nano(size));
    }

    public static snowflake(): Id {
        return new Id(Identifier.instance.snowflake());
    }

    public static hash(string: string, encode: "md5" | "sha-1" | "sha-256"): Id {
        return new Id(Identifier.instance.hash(string, encode));
    }

    public static byString(value: string): Id {
        return new Id(Identifier.instance.byString(value));
    }
}
