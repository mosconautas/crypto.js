export class CompressionBase {
	protected _resolve(value: string | object | Buffer | ArrayBuffer | NodeJS.ArrayBufferView): Buffer {
		switch (true) {
			case Buffer.isBuffer(value):
				return value;
			case value instanceof ArrayBuffer:
				return Buffer.from(value);
			case value instanceof Uint8Array:
				return Buffer.from(value);
			case typeof value === "string":
				return Buffer.from(value);
			default:
				return Buffer.from(JSON.stringify(value));
		}
	}
}
