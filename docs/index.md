---
title: MEDHIRA Mongoose Utils
---

<p align="center">
  <img src="https://raw.githubusercontent.com/HELLOMEDHIRA/medhira/main/assets/medhira-logo.png" alt="MEDHIRA Logo" width="150"/>
</p>

<p align="center">
  <strong>Engineering Intelligence Across Everything</strong>
</p>

---

`medhira-mongoose-utils` is a lightweight and flexible Mongoose plugin utility for field-level encryption.

!!! note
    This package requires **mongoose** and **mongodb** as dependencies.

## Why MEDHIRA?

Data security is critical. **MEDHIRA Mongoose Utils** provides:

- :shield: **Field-Level Encryption** - Encrypt specific fields
- :key: **Custom Functions** - Use your own encrypt/decrypt
- :package: **Preserved Options** - Keeps `required`, `default`, etc.
- :eye: **Getter Support** - Works with `toJSON`/`toObject`

## Quick Example

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';

applyEncryptedFields({
  schema: CustomerSchema,
  encryptedFields: ['pan', 'aadhaar'],
  options: {
    encrypt: encryptText,
    decrypt: decryptText,
  }
});
```

## Sponsor & Support

To keep this library maintained and up-to-date, please consider sponsoring it on GitHub.

Or, if you're looking for private support or help, reach out to us at **hello.medhira@gmail.com**

---

**MEDHIRA** - Engineering Intelligence Across Everything