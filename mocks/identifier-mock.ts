import { JestMock } from "@mosconautas/test";
import type {
    IStringIdentifierGenerator,
    IUidIdentifierGenerator,
    IUidIdentifierVerifier,
    IUuidIdentifierGenerator,
    IUuidIdentifierVerifier,
} from "../src";

export class UidIdentifierGeneratorMock extends JestMock implements IUidIdentifierGenerator {
    public get uid(): jest.Mock {
        return this.that;
    }
}

export class UidIdentifierVerifierMock extends JestMock implements IUidIdentifierVerifier {
    public get isUid(): jest.Mock {
        return this.that;
    }
}

export class UuidIdentifierGeneratorMock extends JestMock implements IUuidIdentifierGenerator {
    public get uuid(): jest.Mock {
        return this.that;
    }
}

export class UuidIdentifierVerifierMock extends JestMock implements IUuidIdentifierVerifier {
    public get isUuid(): jest.Mock {
        return this.that;
    }
}

export class IdentifierGenerator extends JestMock implements IStringIdentifierGenerator {
    public get byString(): jest.Mock {
        return this.that;
    }
}
