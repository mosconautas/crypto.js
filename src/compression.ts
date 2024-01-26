export type InputType = string | object | Buffer | ArrayBuffer | NodeJS.ArrayBufferView;

export interface ICompressor {
    compress(value: InputType): Promise<Buffer>;
}
export interface IDescompressor {
    decompress(value: InputType): Promise<Buffer>;
}

export interface IGzipCompresser extends ICompressor {
    gzip(value: InputType): Promise<Buffer>;
}
export interface IGunzipDecompresser extends IDescompressor {
    gunzip(value: InputType): Promise<Buffer>;
}

export interface IUnzipDescompresser extends IDescompressor {
    unzip(value: InputType): Promise<Buffer>;
}

export interface IBrotliCompresser extends ICompressor {}
export interface IBrotliDecompresser extends IDescompressor {}

export interface IGzip extends IGzipCompresser, IGunzipDecompresser {}
export interface IBrotli extends IBrotliCompresser, IBrotliDecompresser {}
export interface ICompression extends ICompressor, IDescompressor {}
