import { promisify } from "node:util";
import { gunzip, gzip } from "node:zlib";
import type { IGzip } from "../compression";
import { CompressionBase } from "./compression-base";

export class ZlibGzip extends CompressionBase implements IGzip {
	public get compress() {
		return this.gzip;
	}

	public get decompress() {
		return this.gunzip;
	}

	public async gzip(value: string | object | Buffer | ArrayBuffer | NodeJS.ArrayBufferView): Promise<Buffer> {
		return await promisify(gzip)(this._resolve(value));
	}

	public async gunzip(value: string | Buffer): Promise<Buffer> {
		return await promisify(gunzip)(Buffer.isBuffer(value) ? value : Buffer.from(value.toString()));
	}
}
