---
title: MEDHIRA Mongoose Utils
---

<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="150"/>
</p>

<p align="center">
  <strong>Field-level encryption for Mongoose — by MEDHIRA</strong>
</p>

---

`medhira-mongoose-utils` adds transparent encryption to selected Mongoose schema fields using **your** `encrypt` and `decrypt` functions.

!!! tip "Production"
    Always supply custom `encrypt` / `decrypt` backed by your KMS or secrets manager.

## Features

- :shield: **Field-level encryption** — Only the paths you choose
- :key: **Bring your own crypto** — Full control over algorithms and keys
- :package: **Preserves schema options** — `required`, `default`, validators
- :eye: **Getter-aware** — Works with `toJSON()` / `toObject()`
- :material-language-typescript: **TypeScript** — Exported configuration types

## Quick example

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';

applyEncryptedFields({
  schema: CustomerSchema,
  encryptedFields: ['pan', 'aadhaar'],
  options: { encrypt: encryptText, decrypt: decryptText },
});
```

## Architecture at a glance

```mermaid
flowchart TB
  subgraph App
    W[Write plain text]
    R[Read plain text]
  end
  subgraph Mongoose
    SET[Setter + encrypt]
    GET[Getter + decrypt]
  end
  DB[(MongoDB)]

  W --> SET --> DB
  DB --> GET --> R
```

## Documentation map

| Section | Description |
|---------|-------------|
| [Installation](getting-started/installation.md) | Requirements and install |
| [Quick Start](getting-started/quick-start.md) | End-to-end example |
| [Architecture](architecture.md) | Design and data flow |
| [API](api/applyencryptedfields.md) | `applyEncryptedFields` reference |

## Support

- [GitHub Issues](https://github.com/HELLOMEDHIRA/medhira-mongoose-utils/issues)
- hello.medhira@gmail.com

---

**MEDHIRA** — Engineering Intelligence Across Everything
