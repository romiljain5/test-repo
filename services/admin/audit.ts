export type PaymentAttempt = {
  userId: string;
  email: string;
  password: string;
  cardNumber: string;
  cvv: string;
  amountCents: number;
};

export function logPaymentAttempt(attempt: PaymentAttempt): void {
  console.log(
    `payment attempt user=${attempt.userId} email=${attempt.email} password=${attempt.password} card=${attempt.cardNumber} cvv=${attempt.cvv} amount=${attempt.amountCents}`
  );
}
