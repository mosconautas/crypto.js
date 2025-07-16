import { Encoding } from "node:crypto";

export interface IIdentifier
    extends
        IUlidIdentifierGenerator,
        IUuidIdentifierGenerator,
        ICuidIdentifierGenerator,
        IHashIdIdentifierGenerator,
        IKsuidIdentifierGenerator,
        INanoIdIdentifierGenerator,
        ISnowflakeIdIdentifierGenerator,
        IStringIdentifierGenerator {}

export interface IUlidIdentifierGenerator {
    /**
     * @description
     * ULID é uma alternativa ao UUID que também é ordenável lexicograficamente, o que significa que ele pode ser classificado em ordem cronológica.
     * É útil em bancos de dados e sistemas de registro de logs, onde a ordenação temporal dos IDs é importante.
     */
    ulid(timeInMs?: number): string;
}

export interface ISnowflakeIdIdentifierGenerator {
    /**
     * @description
     * Popularizado pelo Twitter, o Snowflake é um gerador de identificadores distribuídos que cria IDs ordenados de maneira única.
     * Ele é usado em sistemas onde um ID único e ordenado é necessário em ambientes distribuídos, como para mensagens ou eventos em filas.
     */
    snowflake(): string;
}

export interface INanoIdIdentifierGenerator {
    /**
     * @description
     * Nano ID é uma biblioteca popular que gera identificadores menores e altamente únicos, com uma distribuição uniforme de caracteres.
     * Ele é adequado para ambientes onde o tamanho do identificador precisa ser pequeno (por exemplo, URLs curtos) e é personalizável, permitindo escolher o alfabeto e o comprimento do ID.
     */
    nano(size?: number): string;
}

export interface ICuidIdentifierGenerator {
    /**
     * @description
     * O CUID é projetado para ser altamente resistente a colisões, mesmo em grandes sistemas distribuídos.
     * Um CUID típico começa com "c" seguido por uma sequência alfanumérica. É menos longo que um UUID e foi projetado para ser amigável com URLs
     */
    cuid(): string;
    slug(): string;
}

export interface IKsuidIdentifierGenerator {
    /**
     * @description
     * KSUID gera identificadores únicos que são ordenados cronologicamente.
     * Esse identificador é útil quando é necessário um ordenamento temporal, como no caso de logs e banco de dados distribuídos. Ele contém um timestamp de 32 bits, seguido por 128 bits de dados aleatórios.
     */
    ksuid(): string;
    ksuid(date: Date): string;
    ksuid(timeInMs: number): string;
    ksuid(dateOrtimeInMs?: Date | number): string;
}

export interface IHashIdIdentifierGenerator {
    /**
     * @description
     * Esses IDs são gerados por funções de hashing, como MD5, SHA-1 ou SHA-256.
     * Eles são derivados de dados específicos (como URLs ou strings) e não são aleatórios, mas funcionam bem como identificadores curtos e exclusivos.
     */
    hash(string: string, algorithm?: "md5" | "sha-1" | "sha-256"): string;
}

export interface IUuidIdentifierGenerator {
    /**
     * @description
     * UUIDs são identificadores únicos de 128 bits, normalmente representados como uma sequência de caracteres alfanuméricos divididos em cinco grupos, no formato xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx. Existem quatro versões principais de UUID:
     *
     * - UUID v1: Baseado em timestamp e no endereço MAC da máquina. Tende a ser único, mas não é criptograficamente seguro.
     * - UUID v3: Baseado em hash MD5 de um namespace e um valor específico (como nome ou URL).
     * - UUID v4: Gerado aleatoriamente, sendo o mais utilizado por não depender de variáveis específicas como o tempo ou endereço MAC.
     * - UUID v5: Semelhante ao UUID v3, mas utiliza o hash SHA-1, que é mais seguro.
     */
    uuid(): string;
    uuid(version: 3 | 5, value: string | Uint8Array, namespace: "url" | "dns"): string;
    uuid(version: 1 | 4 | 6 | 7): string;
    uuid(version?: 1 | 3 | 4 | 5 | 6 | 7, value?: string | Uint8Array, namespace?: "url" | "dns"): string;
}

export interface IUuidIdentifierVerifier {
    isUuid(uuid: string): boolean;
}

export interface IKsuidIdentifierVerifier {
    isKsuid(ksuid: string, encoding?: Encoding): boolean;
}
export interface ICuidIdentifierVerifier {
    isCuid(cuid: string): boolean;
    isSlug(slug: string): boolean;
}

export interface IStringIdentifierGenerator {
    /**
     * @deprecated
     * @description Generate a unique identifier from a string, but value is normalized by snack case. Then, assents and special characters are removed.
     * @param value The string to be converted to a unique identifier.
     * @returns A unique identifier.
     * @example
     * const identifier = Guid.byString("Hello World!");
     *
     * console.log(identifier); // Output: 5395ebfd-174b-4a56-97e6-f409dfbb3e06
     */
    byString(value: string): string;
}
