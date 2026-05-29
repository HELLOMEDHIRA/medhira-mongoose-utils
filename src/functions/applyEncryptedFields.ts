import * as mongoose from 'mongoose';
import decryptText from '../internal/decryptText';
import encryptText from '../internal/encryptText';
import { ApplyEncryptedFieldsConfig } from '../interfaces/applyEncryptedFields.interface';

const { Types } = mongoose.Schema;
const JSON_TAG = '__json__::';

const applyEncryptedFields = (props: ApplyEncryptedFieldsConfig): void => {
  const {
    schema,
    encryptedFields,
    fields,
    options,
    jsonSerialize,
    json_serialize,
  } = props;

  const resolvedFields = encryptedFields ?? fields;
  if (!resolvedFields?.length) {
    throw new Error(
      'applyEncryptedFields requires `encryptedFields` (or deprecated `fields`).',
    );
  }

  const serializeJson = jsonSerialize ?? json_serialize ?? true;
  const { encrypt = encryptText, decrypt = decryptText } = options ?? {};
  const encryptedFieldsPatch: Record<string, mongoose.SchemaDefinitionProperty> =
    {};

  resolvedFields.forEach((field) => {
    const path = schema.path(field);
    if (!path) {
      console.warn(
        `Field "${field}" is not defined in the schema. Skipping encryption.`,
      );
      return;
    }

    const originalOptions = path.options || {};
    if (!serializeJson && path.instance !== 'String') {
      console.warn(
        `Skipping non-string field "${field}" (jsonSerialize is false).`,
      );
      return;
    }

    encryptedFieldsPatch[field] = {
      ...originalOptions,
      type: Types.String,
      set: (value: unknown) => {
        if (value == null) return value;
        const isString = typeof value === 'string';
        if (serializeJson && !isString) {
          return encrypt(JSON_TAG + JSON.stringify(value));
        }
        return encrypt(String(value));
      },
      get: (value: string) => {
        if (value == null) return value;
        const decrypted = decrypt(value);
        if (serializeJson && decrypted.startsWith(JSON_TAG)) {
          const stripped = decrypted.slice(JSON_TAG.length);
          try {
            return JSON.parse(stripped);
          } catch (err) {
            console.warn('Failed to parse JSON-tagged decrypted value:', err);
            return decrypted;
          }
        }
        return decrypted;
      },
    };
  });

  schema.add(encryptedFieldsPatch);

  const toJson = schema.get('toJSON') as Record<string, unknown> | undefined;
  const toObject = schema.get('toObject') as
    | Record<string, unknown>
    | undefined;

  schema.set('toJSON', { ...toJson, getters: true });
  schema.set('toObject', { ...toObject, getters: true });
};

export default applyEncryptedFields;
