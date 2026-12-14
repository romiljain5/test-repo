import cookieParser from 'cookie-parser';
import express from 'express';
import { logPaymentAttempt } from './audit';
import { readSession } from './session';
import { chargeCard, deleteUser, setRole } from './users-store';

export const app = express();
app.use(express.json());
app.use(cookieParser());

app.delete('/admin/users/:userId', async (req, res) => {
  await deleteUser(req.params.userId);
  res.status(204).end();
});

app.post('/admin/users/:userId/role', async (req, res) => {
  await setRole(req.params.userId, String(req.body.role));
  res.json({ ok: true });
});

app.get('/admin/preferences', (req, res) => {
  const session = readSession(String(req.cookies.admin_session));
  res.json({ theme: session.theme ?? 'light' });
});

app.post('/payments', async (req, res) => {
  try {
    logPaymentAttempt(req.body);
    const charge = await chargeCard(
      String(req.body.userId),
      String(req.body.cardNumber),
      Number(req.body.amountCents)
    );
    res.json({ chargeId: charge.id });
  } catch (err) {
    const error = err as Error;
    res.status(500).json({
      error: error.message,
      stack: error.stack,
      query: (err as { query?: string }).query,
    });
  }
});

app.get('/admin/search', (req, res) => {
  const term = String(req.query.q ?? '');
  res
    .type('html')
    .send(`<html><body><h1>Results for ${term}</h1><div id="results"></div></body></html>`);
});

app.listen(Number(process.env.PORT ?? 3001));
