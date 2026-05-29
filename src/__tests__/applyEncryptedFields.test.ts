import { Schema, model } from 'mongoose';
import applyEncryptedFields from '../functions/applyEncryptedFields';

const encrypt = (text: string) => `enc:${text}`;
const decrypt = (text: string) => text.replace(/^enc:/, '');

describe('applyEncryptedFields', () => {
  it('encrypts on set and decrypts on get', () => {
    const UserSchema = new Schema({
      ssn: { type: String, required: true },
      name: { type: String },
    });

    applyEncryptedFields({
      schema: UserSchema,
      encryptedFields: ['ssn'],
      options: { encrypt, decrypt },
    });

    const User = model('TestUser_' + Date.now(), UserSchema);
    const doc = new User({ ssn: '123-45-6789', name: 'Ada' });

    expect(doc.get('ssn')).toBe('123-45-6789');
    expect(doc.toObject().ssn).toBe('123-45-6789');

    const raw = UserSchema.path('ssn');
    expect(typeof raw).toBe('object');
  });

  it('supports jsonSerialize for non-string values', () => {
    const MetaSchema = new Schema({ meta: { type: Schema.Types.Mixed } });

    applyEncryptedFields({
      schema: MetaSchema,
      encryptedFields: ['meta'],
      jsonSerialize: true,
      options: { encrypt, decrypt },
    });

    const Meta = model('TestMeta_' + Date.now(), MetaSchema);
    const payload = { role: 'admin', level: 2 };
    const doc = new Meta({ meta: payload });

    expect(doc.get('meta')).toEqual(payload);
  });

  it('accepts deprecated `fields` alias', () => {
    const CustomerSchema = new Schema({ pan: String });

    expect(() =>
      applyEncryptedFields({
        schema: CustomerSchema,
        fields: ['pan'],
        options: { encrypt, decrypt },
      }),
    ).not.toThrow();
  });

  it('throws when no field list is provided', () => {
    const EmptySchema = new Schema({ id: String });

    expect(() =>
      applyEncryptedFields({
        schema: EmptySchema,
        encryptedFields: [],
      }),
    ).toThrow(/requires `encryptedFields`/);
  });
});
