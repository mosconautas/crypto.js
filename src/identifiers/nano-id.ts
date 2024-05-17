// import { nanoid } from "nanoid";
import { INanoIdIdentifierGenerator } from "../identifier";

export class NanoId implements INanoIdIdentifierGenerator {
    public static readonly instance: NanoId = new NanoId();

    public nano(size?: number): string {
        // return nanoid(size);
        throw new Error("Method not implemented.");
    }
}
