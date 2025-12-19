import React from 'react';

interface Props {
  orderId: number;
  totalAmount: number;
  paymentUrl: string;
}

export const PayOrderTemplate: React.FC<Props> = ({ orderId, totalAmount, paymentUrl }) => (
  <div>
    <h1>замовлення #{orderId}</h1>

    <p>
      Оплатіть замовлення на сумму <b>{totalAmount} ₴</b>. Перейдіть{' '}
      <a href={paymentUrl}>по цій посиланню</a> для оплати замовлення.
    </p>
  </div>
);
