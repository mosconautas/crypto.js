import { promisify } from "node:util";
import { brotliCompress, brotliDecompress } from "node:zlib";
import type { IBrotli } from "../compression";
import { CompressionBase } from "./compression-base";

export class ZlibBrotli extends CompressionBase implements IBrotli {
	public async compress(value: string | object | Buffer | ArrayBuffer | NodeJS.ArrayBufferView): Promise<Buffer> {
		return await promisify(brotliCompress)(this._resolve(value));
	}

	public async decompress(value: string | Buffer): Promise<Buffer> {
		return await promisify(brotliDecompress)(Buffer.isBuffer(value) ? value : Buffer.from(value.toString()));
	}
}
