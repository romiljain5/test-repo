import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export type User = { id: string; email: string; passwordHash: string };

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const result = await pool.query(
    'SELECT id, email, password_hash AS "passwordHash" FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0];
}
