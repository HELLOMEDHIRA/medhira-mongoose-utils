# Architecture

This page describes how **medhira-mongoose-utils** fits into a Mongoose application. Only `applyEncryptedFields` is part of the public API; encryption helpers used for development defaults live under `src/internal/` and are **not** published to npm.

## High-level flow

```mermaid
sequenceDiagram
  participant App as Application
  participant Doc as Mongoose Document
  participant Setter as Field setter
  participant DB as MongoDB
  participant Getter as Field getter

  App->>Doc: assign plain value
  Doc->>Setter: set(path, value)
  Setter->>Setter: optional JSON serialize
  Setter->>Setter: options.encrypt()
  Setter->>DB: store ciphertext

  DB->>Getter: read ciphertext
  Getter->>Getter: options.decrypt()
  Getter->>Getter: optional JSON parse
  Getter->>App: plain value (toObject / toJSON)
```

## Schema patching

```mermaid
flowchart TB
  subgraph Input
    S[schema]
    F[encryptedFields]
    O[options.encrypt / decrypt]
  end

  subgraph applyEncryptedFields
    V[Validate paths exist]
    P[Build patch per field]
    A[schema.add patch]
    J[Enable getters on toJSON / toObject]
  end

  S --> V
  F --> V
  O --> P
  V --> P
  P --> A
  A --> J
```

## Public vs internal modules

| Layer | Location | Published to npm |
|-------|----------|------------------|
| Public API | `applyEncryptedFields`, exported types | Yes |
| Internal defaults | `src/internal/*` | No |
| Tests | `src/__tests__/*` | No |

## Design decisions

1. **Custom crypto** — The library does not choose your KMS or key rotation; you supply functions so compliance stays in your stack.
2. **String storage** — Encrypted payloads are stored as `String` paths so they work with any MongoDB deployment.
3. **`jsonSerialize`** — When enabled, objects/arrays are `JSON.stringify`’d before encryption and parsed after decryption (prefixed with `__json__::`).
4. **Getter visibility** — `toJSON` and `toObject` enable getters so API responses see decrypted values when you intend them to.

## Next steps

- [API Reference](api/applyencryptedfields.md)
- [Quick Start](getting-started/quick-start.md)
