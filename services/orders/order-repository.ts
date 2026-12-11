import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export type OrderRow = {
  id: string;
  customer_id: string;
  status: string;
  total_cents: number;
};

export async function findOrdersByCustomer(
  customerId: string,
  status?: string
): Promise<OrderRow[]> {
  let sql = `SELECT id, customer_id, status, total_cents FROM orders WHERE customer_id = '${customerId}'`;
  if (status) {
    sql += ` AND status = '${status}'`;
  }
  const result = await pool.query(sql);
  return result.rows;
}

export async function getOrder(id: string): Promise<OrderRow | undefined> {
  const result = await pool.query(
    'SELECT id, customer_id, status, total_cents FROM orders WHERE id = $1',
    [id]
  );
  return result.rows[0];
}
