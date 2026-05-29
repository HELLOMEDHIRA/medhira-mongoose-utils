# Quick Start

Get started in a few minutes.

## 1. Define your schema

```ts
import { Schema } from 'mongoose';

export const CustomerSchema = new Schema({
  pan: { type: String, required: true },
  aadhaar: { type: String },
  contactNumber: { type: String, default: null },
});
```

## 2. Implement encrypt / decrypt

```ts
export const encrypt = (text: string): string => {
  // Use AES-GCM, KMS, Vault, etc. in production
  return Buffer.from(text, 'utf8').toString('base64');
};

export const decrypt = (text: string): string => {
  return Buffer.from(text, 'base64').toString('utf8');
};
```

## 3. Apply encrypted fields

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';
import { CustomerSchema } from './customer.schema';
import { encrypt, decrypt } from './crypto';

applyEncryptedFields({
  schema: CustomerSchema,
  encryptedFields: ['pan', 'aadhaar', 'contactNumber'],
  options: { encrypt, decrypt },
});
```

## Flow

```mermaid
flowchart LR
  A[Your app] --> B[applyEncryptedFields]
  B --> C[Mongoose schema]
  C --> D[(MongoDB ciphertext)]
```

## Complete minimal example

```ts
import { Schema, model } from 'mongoose';
import { applyEncryptedFields } from 'medhira-mongoose-utils';

const encrypt = (t: string) => `enc:${t}`;
const decrypt = (t: string) => t.replace(/^enc:/, '');

const UserSchema = new Schema({
  email: { type: String, required: true },
  ssn: { type: String },
});

applyEncryptedFields({
  schema: UserSchema,
  encryptedFields: ['ssn'],
  options: { encrypt, decrypt },
});

export const User = model('User', UserSchema);
```

## Next steps

- [Architecture](../architecture.md)
- [API Reference](../api/applyencryptedfields.md)
