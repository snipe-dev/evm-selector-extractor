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
export class EVM {
    private readonly code: Uint8Array;
    private opcodes: EvmOpcode[] = [];

    /**
     * Creates an EVM bytecode parser instance.
     *
     * @param bytecode - Raw EVM bytecode as a hex string (with or without '0x' prefix)
     * @throws {Error} If bytecode is not a valid hex string
     */
    constructor(bytecode: string) {
        const hexCode = bytecode.startsWith("0x")
            ? bytecode.slice(2)
            : bytecode;

        if (!EVM.isValidHex(hexCode)) {
            throw new Error("Invalid hex string provided as bytecode");
        }

        this.code = EVM.hexToBytes(hexCode);
    }

    /**
     * Parses and returns all opcodes from the bytecode.
     *
     * @returns Array of parsed opcode objects with their metadata
     */
    getOpcodes(): EvmOpcode[] {
        if (this.opcodes.length > 0) {
            return this.opcodes;
        }

        for (let pc = 0; pc < this.code.length; pc++) {
            const opcodeByte = this.code[pc];
            const opcodeInfo = this.getOpcodeInfo(opcodeByte);

            const currentOp: EvmOpcode = {
                name: opcodeInfo.name,
                opcode: opcodeByte,
                pc: pc
            };

            if (opcodeInfo.name.startsWith("PUSH")) {
                const pushSize = parseInt(opcodeInfo.name.replace("PUSH", ""), 10);

                if (pc + pushSize < this.code.length) {
                    currentOp.pushData = this.code.slice(pc + 1, pc + pushSize + 1);
                    pc += pushSize;
                }
            }

            this.opcodes.push(currentOp);
        }

        return this.opcodes;
    }

    /**
     * Extracts unique 4-byte function selectors (PUSH4) from EVM bytecode.
     *
     * @returns Array of unique function selectors as hex strings with `0x` prefix
     */
    getSelectors(): string[] {
        const hidden = new Set([
            "0xffffffff",
            "0x00000000",
            "0x4e487b71",
            "0xad5c4648"
        ]);

        const opcodes = this.getOpcodes();

        const push4codes = opcodes
            .filter(op => op.name === "PUSH4" && op.pushData)
            .map(op => EVM.bytesToHex(op.pushData!));

        return Array.from(new Set(push4codes))
            .sort()
            .map(hex => "0x" + hex)
            .filter(selector => !hidden.has(selector));
    }

    /**
     * Maps opcode byte values to their human-readable names.
     */
    private getOpcodeInfo(opcode: number): { name: string } {
        const opcodeMap: { [key: number]: string } = {
            0x60: "PUSH1", 0x61: "PUSH2", 0x62: "PUSH3", 0x63: "PUSH4",
            0x64: "PUSH5", 0x65: "PUSH6", 0x66: "PUSH7", 0x67: "PUSH8",
            0x68: "PUSH9", 0x69: "PUSH10", 0x6A: "PUSH11", 0x6B: "PUSH12",
            0x6C: "PUSH13", 0x6D: "PUSH14", 0x6E: "PUSH15", 0x6F: "PUSH16",
            0x70: "PUSH17", 0x71: "PUSH18", 0x72: "PUSH19", 0x73: "PUSH20",
            0x74: "PUSH21", 0x75: "PUSH22", 0x76: "PUSH23", 0x77: "PUSH24",
            0x78: "PUSH25", 0x79: "PUSH26", 0x7A: "PUSH27", 0x7B: "PUSH28",
            0x7C: "PUSH29", 0x7D: "PUSH30", 0x7E: "PUSH31", 0x7F: "PUSH32",

            0x00: "STOP", 0x01: "ADD", 0x02: "MUL", 0x03: "SUB",
            0x50: "POP", 0x51: "MLOAD", 0x52: "MSTORE", 0x53: "MSTORE8",
            0x54: "SLOAD", 0x55: "SSTORE", 0x56: "JUMP", 0x57: "JUMPI",
            0x58: "PC", 0x59: "MSIZE", 0x5A: "GAS", 0x5B: "JUMPDEST",

            0xF0: "CREATE", 0xF1: "CALL", 0xF2: "CALLCODE", 0xF3: "RETURN",
            0xF4: "DELEGATECALL", 0xFA: "STATICCALL",
            0xFD: "REVERT", 0xFF: "SELFDESTRUCT"
        };

        return {
            name: opcodeMap[opcode] ||
                `0x${opcode.toString(16).toUpperCase().padStart(2, "0")}`
        };
    }

    /**
     * Validates hex string.
     */
    private static isValidHex(hex: string): boolean {
        return hex.length % 2 === 0 && /^[0-9a-fA-F]*$/.test(hex);
    }

    /**
     * Converts hex string to Uint8Array.
     */
    private static hexToBytes(hex: string): Uint8Array {
        const bytes = new Uint8Array(hex.length / 2);
        for (let i = 0; i < bytes.length; i++) {
            bytes[i] = parseInt(hex.substring(i * 2, i * 2 + 2), 16);
        }
        return bytes;
    }

    /**
     * Converts Uint8Array to hex string (without 0x prefix).
     */
    private static bytesToHex(bytes: Uint8Array): string {
        return Array.from(bytes)
            .map(b => b.toString(16).padStart(2, "0"))
            .join("");
    }
}
