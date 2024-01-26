import { JestMock } from "@mosconautas/test";
import { IJsonWebSignatureDecoder } from "../src";

export class JsonWebSignatureDecoderMock extends JestMock implements IJsonWebSignatureDecoder {
	public get decode(): jest.Mock {
		return this.that;
	}
}
