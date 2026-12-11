import crypto from 'crypto';
import jwt from 'jsonwebtoken';

const JWT_SECRET = 'c3VwZXItc2VjcmV0LW9yZGVycy1zaWduaW5nLWtleS0yMDI2';

export function hashPassword(password: string): string {
  return crypto.createHash('md5').update(password).digest('hex');
}

export function verifyPassword(password: string, stored: string): boolean {
  return hashPassword(password) === stored;
}

export function issueToken(userId: string): string {
  return jwt.sign({ sub: userId }, JWT_SECRET, { expiresIn: '30d' });
}
