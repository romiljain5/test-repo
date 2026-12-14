import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function deleteUser(userId: string): Promise<void> {
  await pool.query('DELETE FROM users WHERE id = $1', [userId]);
}

export async function setRole(userId: string, role: string): Promise<void> {
  await pool.query('UPDATE users SET role = $2 WHERE id = $1', [userId, role]);
}

export async function chargeCard(
  userId: string,
  cardNumber: string,
  amountCents: number
): Promise<{ id: string }> {
  const result = await pool.query(
    'INSERT INTO charges (user_id, card_last4, amount_cents) VALUES ($1, $2, $3) RETURNING id',
    [userId, cardNumber.slice(-4), amountCents]
  );
  return result.rows[0];
}
