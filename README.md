<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="180"/>
</p>

<h1 align="center">medhira-mongoose-utils</h1>

<p align="center">
  <strong>Field-level encryption for Mongoose schemas — simple, typed, and production-ready.</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/medhira-mongoose-utils"><img src="https://img.shields.io/npm/v/medhira-mongoose-utils.svg?style=flat-square&color=indigo" alt="npm version"/></a>
  <a href="https://www.npmjs.com/package/medhira-mongoose-utils"><img src="https://img.shields.io/npm/dm/medhira-mongoose-utils.svg?style=flat-square&color=indigo" alt="npm downloads"/></a>
  <a href="https://medhira-mongoose-utils.readthedocs.io/"><img src="https://img.shields.io/readthedocs/medhira-mongoose-utils?style=flat-square&color=indigo" alt="Docs"/></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue?style=flat-square" alt="License"/></a>
</p>

<p align="center">
  <a href="https://medhira-mongoose-utils.readthedocs.io/en/latest/getting-started/quick-start/">Quick Start</a>
  ·
  <a href="https://medhira-mongoose-utils.readthedocs.io/en/latest/api/applyencryptedfields/">API</a>
  ·
  <a href="https://medhira-mongoose-utils.readthedocs.io/en/latest/architecture/">Architecture</a>
  ·
  <a href="https://github.com/HELLOMEDHIRA/medhira-mongoose-utils/issues">Issues</a>
</p>

---

## Overview

`medhira-mongoose-utils` adds **transparent field-level encryption** to Mongoose schemas. You provide `encrypt` and `decrypt` functions; the library wires Mongoose getters/setters so values are encrypted at rest and decrypted when read.

Ideal for PII such as PAN, Aadhaar, phone numbers, or any sensitive string fields.

## Features

| Feature | Description |
|--------|-------------|
| **Selective fields** | Encrypt only the paths you choose |
| **Custom crypto** | Bring your own `encrypt` / `decrypt` (KMS, Vault, AES, etc.) |
| **Schema options preserved** | `required`, `default`, validators stay intact |
| **JSON-friendly** | Optional `jsonSerialize` for non-string values |
| **TypeScript** | Exported config types |
| **Minimal surface** | Single public export — no internal crypto leaked |

## How it works

```mermaid
flowchart LR
  A[Application code] -->|plain value| B[Mongoose setter]
  B -->|encrypt| C[(MongoDB)]
  C -->|ciphertext| D[Mongoose getter]
  D -->|decrypt| A
```

## Installation

```bash
npm install medhira-mongoose-utils mongoose mongodb
```

**Requirements:** Node.js 18+, Mongoose 8.24+ or 9.x, MongoDB driver 7.2+

## Quick start

```ts
import { Schema } from 'mongoose';
import { applyEncryptedFields } from 'medhira-mongoose-utils';

const CustomerSchema = new Schema({
  pan: { type: String, required: true },
  aadhaar: { type: String },
});

const encrypt = (text: string) => /* your crypto */ `enc:${text}`;
const decrypt = (text: string) => text.replace(/^enc:/, '');

applyEncryptedFields({
  schema: CustomerSchema,
  encryptedFields: ['pan', 'aadhaar'],
  options: { encrypt, decrypt },
});
```

## API

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `schema` | `Schema` | Yes | Mongoose schema to patch |
| `encryptedFields` | `string[]` | Yes | Dot-path field names to encrypt |
| `options.encrypt` | `(value: string) => string` | No* | Encrypt before persist |
| `options.decrypt` | `(value: string) => string` | No* | Decrypt on read |
| `jsonSerialize` | `boolean` | No | Serialize non-strings as JSON (default: `true`) |

\* For production, always pass explicit `encrypt` / `decrypt` implementations backed by your key management.

Full reference: [Read the Docs](https://medhira-mongoose-utils.readthedocs.io/en/latest/api/applyencryptedfields/)

## Security note

> **Use your own encryption in production.** Default internal encryptors are for development only and are **not published** in the npm package. Never store keys inside ciphertext.

## Documentation

- [Installation](https://medhira-mongoose-utils.readthedocs.io/en/latest/getting-started/installation/)
- [Quick Start](https://medhira-mongoose-utils.readthedocs.io/en/latest/getting-started/quick-start/)
- [Architecture](https://medhira-mongoose-utils.readthedocs.io/en/latest/architecture/)
- [API: applyEncryptedFields](https://medhira-mongoose-utils.readthedocs.io/en/latest/api/applyencryptedfields/)

## Contributing

Contributions are welcome. See [Contributing](https://medhira-mongoose-utils.readthedocs.io/en/latest/about/contributing/).

## Support

- GitHub Issues: [HELLOMEDHIRA/medhira-mongoose-utils](https://github.com/HELLOMEDHIRA/medhira-mongoose-utils/issues)
- Email: hello.medhira@gmail.com

## About MEDHIRA

**MEDHIRA** — Engineering Intelligence Across Everything

- [Main docs](https://medhira.readthedocs.io/en/latest/)
- [GitHub](https://github.com/HELLOMEDHIRA)

## License

[Apache-2.0](LICENSE)
