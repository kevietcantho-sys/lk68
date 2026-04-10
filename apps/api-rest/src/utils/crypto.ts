import crypto from "crypto";

// 加密函数
export const encrypt = (plaintext: string, key: string, iv: string) => {
  const cipher = crypto.createCipheriv(
    'aes-256-cbc',
    Buffer.from(key, 'hex') as unknown as Uint8Array,
    Buffer.from(iv, 'hex') as unknown as Uint8Array,
  );
  let encrypted = cipher.update(plaintext, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
}

// 解密函数
export const decrypt = (encryptedtext: string, key: string, iv: string) => {
  const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    Buffer.from(key, 'hex') as unknown as Uint8Array,
    Buffer.from(iv, 'hex') as unknown as Uint8Array,
  );
  let decrypted = decipher.update(encryptedtext, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

export function md5(text: string): string {
  const md5Hash = crypto.createHash('md5');
  md5Hash.update(text);
  return md5Hash.digest('hex')
}
