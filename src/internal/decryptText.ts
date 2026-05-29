import { createDecipheriv, type DecipherGCM } from 'crypto';
import { StringToBuffer } from './bufferUtils';

/** @internal Default decryptor when no custom `options.decrypt` is supplied. */
const decryptText = (encryptedData: string): string => {
  const parts = encryptedData.split('.');
  if (parts.length !== 4) {
    throw new Error('Invalid encrypted payload format.');
  }

  const [encryptedText, securityKey, initVector, authTag] = parts;
  const algorithm = 'AES-256-GCM';

  const decipher = createDecipheriv(
    algorithm,
    StringToBuffer(securityKey),
    StringToBuffer(initVector),
  ) as DecipherGCM;
  decipher.setAuthTag(StringToBuffer(authTag));

  let decryptedData = decipher.update(encryptedText, 'hex', 'utf-8');
  decryptedData += decipher.final('utf-8');
  return decryptedData;
};

export default decryptText;
