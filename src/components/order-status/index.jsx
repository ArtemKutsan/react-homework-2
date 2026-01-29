// src/components/order-status/index.jsx
function OrderStatus({ orderId, status }) {
  return (
    <p>
      Заказ #{orderId}: {status}
    </p>
  );
}

export default OrderStatus;
