import { promisify } from "node:util";
import { unzip } from "node:zlib";
import type { IUnzipDescompresser } from "../compression";
import { CompressionBase } from "./compression-base";

export class ZlibUnzip extends CompressionBase implements IUnzipDescompresser {
    public get decompress() {
        return this.unzip;
    }

    public async unzip(value: string | object | Buffer | ArrayBuffer | NodeJS.ArrayBufferView) {
        return await promisify(unzip)(this._resolve(value));
    }
}
