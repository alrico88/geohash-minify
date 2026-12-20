# geohash-minify

Compress a list of geohashes using the best combination across various precisions.

## Installation

```bash
npm i geohash-minify
```

Supports both ESM and CommonJS. Requires Node.js `>=22`.

## Usage

### ESM

```ts
import { compressGeohashes, getCombinations } from 'geohash-minify';

const compressed = compressGeohashes(getCombinations('ezjmu'), 1);
// ['ezjmu']
```

### CommonJS

```js
const { compressGeohashes, getCombinations } = require('geohash-minify');

const compressed = compressGeohashes(getCombinations('ezjmu'), 1);
// ['ezjmu']
```

## API

### `getCombinations(geohash)`

Returns all 32 child geohashes for the given parent geohash using the standard base32 alphabet.

| Parameter | Type     | Description           |
| --------- | -------- | --------------------- |
| `geohash` | `string` | Parent geohash prefix |

Returns `string[]`.

### `compressGeohashes(input, minLevel)`

Compresses an array of geohashes by repeatedly replacing complete sets of 32 sibling cells with their parent cell down to `minLevel`.

- Inputs are normalized to lowercase and validated against the base32 alphabet (`[0-9bcdefghjkmnpqrstuvwxyz]+`); empty or invalid strings throw an `Error`.
- Redundant descendants are deduplicated when mixed precisions are present (e.g. `['u0', 'u00', 'u01']` → `['u0']`).
- If `minLevel` is non-finite or less than `1` (including `undefined`), it defaults to `1`.

| Parameter  | Type       | Description                            |
| ---------- | ---------- | -------------------------------------- |
| `input`    | `string[]` | List of geohashes to compress          |
| `minLevel` | `number`   | Minimum precision level to compress to |

Returns `string[]`.

## Development

```bash
bun install
bun run check
bun run coverage
bun run build
```

## License

MIT
