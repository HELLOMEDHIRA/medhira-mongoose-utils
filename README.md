<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="200"/>
</p>

<p align="center">
  <strong>Engineering Intelligence Across Everything</strong>
</p>

---

# medhira-mongoose-utils

`medhira-mongoose-utils` is a lightweight and flexible Mongoose plugin utility that allows you to easily add **field-level encryption and decryption** to your schemas using your own `encrypt` and `decrypt` functions.

Perfect for securing sensitive fields like PAN, Aadhaar, contact numbers, or any personally identifiable information (PII).

## Why MEDHIRA?

Data security is critical. **MEDHIRA Mongoose Utils** provides:

- **Field-Level Encryption** - Encrypt specific fields in your schema
- **Custom Functions** - Use your own encrypt/decrypt logic
- **Preserved Options** - Keeps Mongoose options like `required`, `default`
- **Getter Support** - Works with `toJSON` and `toObject`
- **TypeScript Support** - Full type definitions

## Installation

```bash
# NPM
npm install medhira-mongoose-utils

# Yarn
yarn add medhira-mongoose-utils
```

## Usage

### 1. Your Schema

```ts
import { Schema } from 'mongoose';

const CustomerSchema = new Schema({
  pan: { type: String, required: true },
  aadhaar: { type: String },
  contactNumber: { type: String, default: null },
});
```

### 2. Your Encryption Functions

```ts
export const encryptText = (text: string): string => {
  return 'encrypted-' + text;
};

export const decryptText = (text: string): string => {
  return text.replace('encrypted-', '');
};
```

### 3. Apply Encrypted Fields

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';
import { CustomerSchema } from './models';
import { encryptText, decryptText } from './crypto';

applyEncryptedFields({
  schema: CustomerSchema,
  encryptedFields: ['pan', 'aadhaar', 'contactNumber'],
  options: {
    encrypt: encryptText,
    decrypt: decryptText,
  }
});
```

## API

### applyEncryptedFields

| Option | Type | Description |
|--------|------|-------------|
| `schema` | `Schema` | The Mongoose schema |
| `encryptedFields` | `string[]` | Fields to encrypt/decrypt |
| `encrypt` | `(value: string) => string` | Custom encryption function |
| `decrypt` | `(value: string) => string` | Custom decryption function |

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## Sponsor & Support

To keep this library maintained and up-to-date, please consider sponsoring it on GitHub.

Or, if you're looking for private support or help in customizing the experience, reach out to us at **hello.medhira@gmail.com**

## About MEDHIRA

**MEDHIRA** - Engineering Intelligence Across Everything

- Website: [https://medhira.readthedocs.io/en/latest/](https://medhira.readthedocs.io/en/latest/)
- GitHub: [https://github.com/HELLOMEDHIRA](https://github.com/HELLOMEDHIRA)
- Email: hello.medhira@gmail.com

---

## License

Apache-2.0

---

Made with passion by MEDHIRA