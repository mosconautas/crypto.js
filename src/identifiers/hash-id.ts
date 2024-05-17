import { createHash } from "node:crypto";
import { IHashIdIdentifierGenerator } from "../identifier";

export class HashId implements IHashIdIdentifierGenerator {
    public static readonly instance: HashId = new HashId();

    public hash(string: string, algorithm?: "md5" | "sha-1" | "sha-256"): string {
        return createHash(algorithm ?? "sha-1")
            .update(string)
            .digest("hex");
    }
}
