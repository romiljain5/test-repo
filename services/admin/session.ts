import serialize from 'node-serialize';

export type AdminSession = { userId: string; role: string; theme?: string };

export function readSession(cookie: string): AdminSession {
  const decoded = Buffer.from(cookie, 'base64').toString('utf8');
  return serialize.unserialize(decoded) as AdminSession;
}

export function writeSession(session: AdminSession): string {
  return Buffer.from(serialize.serialize(session)).toString('base64');
}
