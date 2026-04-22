# Quick Start

Get started with MEDHIRA Mongoose Utils in 5 minutes.

## Step 1: Define Your Schema

```ts
import { Schema } from 'mongoose';

const CustomerSchema = new Schema({
  pan: { type: String, required: true },
  aadhaar: { type: String },
  contactNumber: { type: String, default: null },
  name: { type: String }
});
```

## Step 2: Create Encryption Functions

```ts
export const encryptText = (text: string): string => {
  // Your encryption logic (e.g., AES-256-GCM)
  return Buffer.from(text).toString('base64');
};

export const decryptText = (text: string): string => {
  // Your decryption logic
  return Buffer.from(text, 'base64').toString('utf-8');
};
```

## Step 3: Apply Encryption

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';

applyEncryptedFields({
  schema: CustomerSchema,
  encryptedFields: ['pan', 'aadhaar', 'contactNumber'],
  options: {
    encrypt: encryptText,
    decrypt: decryptText
  }
});
```

## Complete Example

```ts
import { Schema } from 'mongoose';
import { applyEncryptedFields } from 'medhira-mongoose-utils';

const encrypt = (text: string) => Buffer.from(text).toString('base64');
const decrypt = (text: string) => Buffer.from(text, 'base64').toString('utf-8');

const UserSchema = new Schema({
  email: { type: String, required: true },
  ssn: { type: String },
  password: { type: String }
});

applyEncryptedFields({
  schema: UserSchema,
  encryptedFields: ['ssn'],
  options: { encrypt, decrypt }
});

export default UserSchema;
```

## Next Section

- [API Reference](../api/applyencryptedfields.md)