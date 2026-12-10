import express from 'express';
import { issueToken, verifyPassword } from './auth';
import { buildArchive, readExport } from './export';
import { findOrdersByCustomer } from './order-repository';
import { findUserByEmail } from './users';

export const app = express();
app.use(express.json());

app.post('/login', async (req, res) => {
  const user = await findUserByEmail(String(req.body.email));
  if (!user || !verifyPassword(String(req.body.password), user.passwordHash)) {
    res.status(401).json({ error: 'invalid credentials' });
    return;
  }
  res.json({ token: issueToken(user.id) });
});

app.get('/customers/:customerId/orders', async (req, res) => {
  const orders = await findOrdersByCustomer(
    req.params.customerId,
    req.query.status as string | undefined
  );
  res.json({ orders });
});

app.post('/customers/:customerId/export', async (req, res) => {
  const archive = await buildArchive(
    req.params.customerId,
    String(req.body.format ?? 'tgz')
  );
  res.json({ archive });
});

app.get('/exports/download', async (req, res) => {
  const data = await readExport(String(req.query.file));
  res.type('application/octet-stream').send(data);
});

app.listen(Number(process.env.PORT ?? 3000));
