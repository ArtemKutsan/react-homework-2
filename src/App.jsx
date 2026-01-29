import './App.css';
import Greeting from './components/greeting';
import ShoppingList from './components/shopping-list';
import OrderStatus from './components/order-status';

function App() {
  // Данные для задания 2
  const shoppingItems = ['Молоко', 'Хлеб', 'Яйца', 'Сыр'];

  // Данные для задания 2 (пустй список)
  const emptyList = [];

  // Данные для задания 3
  const orders = [
    { orderId: 1, status: 'в пути' },
    { orderId: 2, status: 'доставлен' },
    { orderId: 3, status: 'обработан' },
  ];

  return (
    <>
      <h1>React - Homework 2</h1>

      {/* Задание 1: Компонент приветствия */}
      <section>
        <Greeting name="Artem" />
      </section>

      {/* Задание 2: Список покупок */}
      <section>
        <h2>Список покупок:</h2>
        <ShoppingList items={shoppingItems} />
        <h2>Пустой список покупок:</h2>
        <ShoppingList items={emptyList} />
      </section>

      {/* Задание 3: Статус заказа */}
      {/* <section>
        <h2>Статус заказа:</h2>
        <OrderStatus id={orders[0].orderId} status={orders[0].status} />
      </section> */}

      {/* Задание 3: Статус заказа */}
      <section>
        <h2>Статус заказа:</h2>
        {orders.map((order) => (
          <OrderStatus key={order.orderId} orderId={order.orderId} status={order.status} />
        ))}
      </section>
    </>
  );
}

export default App;
