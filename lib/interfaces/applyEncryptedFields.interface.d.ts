import { Schema } from 'mongoose';
export interface ApplyEncryptedFieldsOptions {
    encrypt?: (value: string) => string;
    decrypt?: (value: string) => string;
}
export interface ApplyEncryptedFieldsConfig {
    schema: Schema;
    /** Field paths to encrypt/decrypt. */
    encryptedFields?: string[];
    /**
     * @deprecated Use `encryptedFields` instead. Kept for backward compatibility.
     */
    fields?: string[];
    options?: ApplyEncryptedFieldsOptions;
    /**
     * When `true` (default), non-string values are JSON-serialized before encryption.
     * When `false`, only Mongoose `String` paths are encrypted.
     */
    jsonSerialize?: boolean;
    /**
     * @deprecated Use `jsonSerialize` instead.
     */
    json_serialize?: boolean;
}
