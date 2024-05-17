import cuid, { isCuid, isSlug, slug } from "cuid";
import { ICuidIdentifierGenerator, ICuidIdentifierVerifier } from "../identifier";

export class Cuid implements ICuidIdentifierGenerator, ICuidIdentifierVerifier {
    public static readonly instance: Cuid = new Cuid();

    public cuid(): string {
        return cuid();
    }

    public slug(): string {
        return slug();
    }

    public isCuid(cuid: string): boolean {
        return isCuid(cuid);
    }

    public isSlug(slug: string): boolean {
        return isSlug(slug);
    }
}
