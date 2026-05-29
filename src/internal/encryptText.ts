import { createCipheriv, randomBytes, type CipherGCM } from 'crypto';
import { BufferToString } from './bufferUtils';

/** @internal Default encryptor when no custom `options.encrypt` is supplied. */
const encryptText = (
  text: string,
  securityKey: Buffer = randomBytes(32),
  initVector: Buffer = randomBytes(16),
): string => {
  const algorithm = 'AES-256-GCM';
  const cipher = createCipheriv(algorithm, securityKey, initVector) as CipherGCM;

  let encryptedData = cipher.update(text, 'utf-8', 'hex');
  encryptedData += cipher.final('hex');

  const authTag = cipher.getAuthTag();
  return [
    encryptedData,
    BufferToString(securityKey),
    BufferToString(initVector),
    BufferToString(authTag),
  ].join('.');
};

export default encryptText;
