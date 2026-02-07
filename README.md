# evm-selector-extractor

[![npm version](https://img.shields.io/npm/v/evm-selector-extractor?style=flat-square)](https://www.npmjs.com/package/evm-selector-extractor)
[![npm downloads](https://img.shields.io/npm/dm/evm-selector-extractor?style=flat-square)](https://www.npmjs.com/package/evm-selector-extractor)

Lightweight Ethereum Virtual Machine (EVM) bytecode selector extractor.

-   Zero dependencies
-   Works in Node.js and Browser
-   ESM + CommonJS compatible
-   Extracts `PUSH4` function selectors directly from raw bytecode

------------------------------------------------------------------------

## npm Package

https://www.npmjs.com/package/evm-selector-extractor

------------------------------------------------------------------------

## Installation

``` bash
npm install evm-selector-extractor
```

------------------------------------------------------------------------

## Usage (Node.js + ethers v6)

``` ts
import { JsonRpcProvider } from "ethers";
import { EVM } from "evm-selector-extractor";

const provider = new JsonRpcProvider("https://ethereum-rpc.publicnode.com");
const address = "0x6982508145454ce325ddbe47a25d4ec3d2311933";

async function main() {
    const bytecode = await provider.getCode(address);
    const evm = new EVM(bytecode);
    console.log(evm.getSelectors());
}

main();
```

------------------------------------------------------------------------

## Usage (CommonJS)

``` js
const { JsonRpcProvider } = require("ethers");
const { EVM } = require("evm-selector-extractor");

const provider = new JsonRpcProvider("https://ethereum-rpc.publicnode.com");

async function main() {
    const bytecode = await provider.getCode(
        "0x6982508145454ce325ddbe47a25d4ec3d2311933"
    );
    const evm = new EVM(bytecode);
    console.log(evm.getSelectors());
}

main();
```

------------------------------------------------------------------------

## Browser Example

``` ts
import { EVM } from "evm-selector-extractor";

const bytecode = "0x63a9059cbb...";
const evm = new EVM(bytecode);

console.log(evm.getSelectors());
```

------------------------------------------------------------------------

## API

### new EVM(bytecode: string)

-   Accepts hex string with or without `0x`
-   Throws if invalid hex

### getOpcodes(): EvmOpcode\[\]

``` ts
interface EvmOpcode {
    name: string;
    opcode: number;
    pc: number;
    pushData?: Uint8Array;
}
```

### getSelectors(): string\[\]

``` ts
string[] // e.g. ["0xa9059cbb", "0x095ea7b3"]
```

------------------------------------------------------------------------

## Why this library?

-   No ABI required
-   No heavy EVM stacks
-   Works directly on raw bytecode
-   Suitable for static analysis and on-chain monitoring tools

------------------------------------------------------------------------

## Build

``` bash
npm run build
```
