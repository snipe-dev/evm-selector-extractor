/**
 * Interface representing an EVM opcode with its metadata
 */
export interface EvmOpcode {
    name: string;
    opcode: number;
    pc: number;
    pushData?: Uint8Array;
}
/**
 * Lightweight EVM bytecode parser for extracting opcodes and function selectors.
 *
 * Zero dependencies.
 * Works in both Node.js and browser environments.
 */
export declare class EVM {
    private readonly code;
    private opcodes;
    /**
     * Creates an EVM bytecode parser instance.
     *
     * @param bytecode - Raw EVM bytecode as a hex string (with or without '0x' prefix)
     * @throws {Error} If bytecode is not a valid hex string
     */
    constructor(bytecode: string);
    /**
     * Parses and returns all opcodes from the bytecode.
     *
     * @returns Array of parsed opcode objects with their metadata
     */
    getOpcodes(): EvmOpcode[];
    /**
     * Extracts unique 4-byte function selectors (PUSH4) from EVM bytecode.
     *
     * @returns Array of unique function selectors as hex strings with `0x` prefix
     */
    getSelectors(): string[];
    /**
     * Maps opcode byte values to their human-readable names.
     */
    private getOpcodeInfo;
    /**
     * Validates hex string.
     */
    private static isValidHex;
    /**
     * Converts hex string to Uint8Array.
     */
    private static hexToBytes;
    /**
     * Converts Uint8Array to hex string (without 0x prefix).
     */
    private static bytesToHex;
}
