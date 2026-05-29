# applyEncryptedFields

Apply field-level encryption to Mongoose schema fields.

## Import

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';
import type { ApplyEncryptedFieldsConfig } from 'medhira-mongoose-utils';
```

## Syntax

```ts
applyEncryptedFields(config: ApplyEncryptedFieldsConfig): void;
```

## Configuration

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `schema` | `Schema` | Yes | The Mongoose schema to augment |
| `encryptedFields` | `string[]` | Yes* | Field paths to encrypt/decrypt |
| `options.encrypt` | `(value: string) => string` | No | Encrypt before save |
| `options.decrypt` | `(value: string) => string` | No | Decrypt on read |
| `jsonSerialize` | `boolean` | No | JSON-encode non-strings before encrypt (default: `true`) |

\* Deprecated alias: `fields` (use `encryptedFields`).

## TypeScript

```ts
interface ApplyEncryptedFieldsOptions {
  encrypt?: (value: string) => string;
  decrypt?: (value: string) => string;
}

interface ApplyEncryptedFieldsConfig {
  schema: Schema;
  encryptedFields: string[];
  fields?: string[]; // deprecated
  options?: ApplyEncryptedFieldsOptions;
  jsonSerialize?: boolean;
  json_serialize?: boolean; // deprecated
}
```

## Example

```ts
import { Schema } from 'mongoose';
import { applyEncryptedFields } from 'medhira-mongoose-utils';

const UserSchema = new Schema({
  email: { type: String, required: true },
  ssn: { type: String },
});

const encrypt = (text: string) => Buffer.from(text, 'utf8').toString('base64');
const decrypt = (text: string) => Buffer.from(text, 'base64').toString('utf8');

applyEncryptedFields({
  schema: UserSchema,
  encryptedFields: ['ssn'],
  options: { encrypt, decrypt },
});
```

## Behavior

- **Null/undefined** — Passed through without encryption.
- **Missing paths** — Warns and skips undefined schema paths.
- **Non-string paths** — When `jsonSerialize` is `false`, only `String` schema types are encrypted.
- **Schema options** — `required`, `default`, and validators on the original path are preserved.
- **Serialization** — `toJSON()` and `toObject()` use getters so decrypted values appear when configured.

## Security

Always provide production-grade `encrypt` / `decrypt` backed by your key management. Do not rely on any built-in development defaults.

## See also

- [Architecture](../architecture.md)
- [Quick Start](../getting-started/quick-start.md)
