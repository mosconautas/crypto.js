import { ulid } from "ulid";
import { IUlidIdentifierGenerator } from "../identifier";

export class Ulid implements IUlidIdentifierGenerator {
    public static readonly instance: Ulid = new Ulid();

    public ulid(timeInMs?: number): string {
        return ulid(timeInMs);
    }
}
