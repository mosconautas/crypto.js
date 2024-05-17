import { Encoding } from "node:crypto";
import ksuid from "ksuid";
import { IKsuidIdentifierGenerator, IKsuidIdentifierVerifier } from "../identifier";

export class Ksuid implements IKsuidIdentifierGenerator, IKsuidIdentifierVerifier {
    public static readonly instance: Ksuid = new Ksuid();

    public ksuid(): string;
    public ksuid(date: Date): string;
    public ksuid(timeInMs: number): string;
    public ksuid(dateOrtimeInMs?: Date | number): string;
    public ksuid(dateOrTimeInMs?: Date | number): string {
        if (dateOrTimeInMs instanceof Date) {
            return ksuid.randomSync(dateOrTimeInMs).string;
        }

        if (typeof dateOrTimeInMs === "number") {
            return ksuid.randomSync(dateOrTimeInMs).string;
        }

        return ksuid.randomSync().string;
    }

    public isKsuid(token: string, encoding: Encoding = "hex"): boolean {
        return ksuid.isValid(Buffer.from(token, encoding));
    }
}
