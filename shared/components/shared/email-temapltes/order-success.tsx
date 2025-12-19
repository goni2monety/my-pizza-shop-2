export const OrderSuccessTemplate: React.FC<Props> = ({ orderId, items }) => (
  <div>
    <h1>Дякуємо за покупку! 🎉</h1>

    <p>Ваше замовлення #{orderId} оплачене. Список товарів:</p>

    <hr />

    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.productItem.product.name} | {item.productItem.price} ₴ x {item.quantity} шт. ={' '}
          {item.productItem.price * item.quantity} ₴
        </li>
      ))}
    </ul>
  </div>
);
