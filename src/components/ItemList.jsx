import ItemCard from "./ItemCard";

const ItemList = ({ items }) => {
  if (!items.length) return <p>No hay productos para mostrar.</p>;

  return (
    <section
      style={{
        display: "grid",
        gap: "12px",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      }}
    >
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </section>
  );
};

export default ItemList;
