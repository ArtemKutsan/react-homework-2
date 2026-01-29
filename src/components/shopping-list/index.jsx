// src/components/shopping-list/index.jsx
function ShoppingList({ items }) {
  if (!items || items.length === 0) {
    return <p>Список покупок пуст</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={Math.random()}>{item}</li>
      ))}
    </ul>
  );
}

export default ShoppingList;
