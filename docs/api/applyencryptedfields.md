# applyEncryptedFields

Apply field-level encryption to Mongoose schema fields.

## Import

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';
```

## Syntax

```ts
applyEncryptedFields(options);
```

## Options

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `schema` | `Schema` | Yes | The Mongoose schema |
| `encryptedFields` | `string[]` | Yes | Fields to encrypt/decrypt |
| `encrypt` | `function` | No | Custom encryption function |
| `decrypt` | `function` | No | Custom decryption function |

## Parameters

### Options Object

```ts
interface ApplyEncryptedFieldsOptions {
  schema: Schema;
  encryptedFields: string[];
  options?: {
    encrypt?: (value: string) => string;
    decrypt?: (value: string) => string;
  };
}
```

## Example

```ts
import { applyEncryptedFields } from 'medhira-mongoose-utils';

const encrypt = (text: string) => Buffer.from(text).toString('base64');
const decrypt = (text: string) => Buffer.from(text, 'base64').toString('utf-8');

applyEncryptedFields({
  schema: UserSchema,
  encryptedFields: ['ssn', 'passport', 'creditCard'],
  options: {
    encrypt,
    decrypt
  }
});
```

## Notes

- Fields should be of type `String`
- Null values are preserved
- Works with `toJSON()` and `toObject()`
- Mongoose options like `required`, `default` are preserved

## Next Section

- [License](../about/license.md)