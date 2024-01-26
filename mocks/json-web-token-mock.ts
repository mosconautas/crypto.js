import { JestMock } from "@mosconautas/test";
import type { IJsonWebTokenDecoder, IJsonWebTokenEncoder, IJsonWebTokenVerifier } from "../src";

export class JsonWebTokenDecoderMock extends JestMock implements IJsonWebTokenDecoder {
    public get decode(): jest.Mock {
        return this.that;
    }
}

export class JsonWebTokenEncoderMock extends JestMock implements IJsonWebTokenEncoder {
    public get encode(): jest.Mock {
        return this.that;
    }
}

export class JsonWebTokenVerifier extends JestMock implements IJsonWebTokenVerifier {
    public get verify(): jest.Mock {
        return this.that;
    }
}
