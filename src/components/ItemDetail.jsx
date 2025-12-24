import ItemCount from "./ItemCount";

const ItemDetail = ({ item }) => {
  return (
    <section
      style={{
        display: "grid",
        gap: "16px",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "start",
      }}
    >
      <img src={item.img} alt={item.title} style={{ width: "100%", borderRadius: "14px" }} />

      <div>
        <h2 style={{ marginTop: 0 }}>{item.title}</h2>
        <p style={{ color: "#444" }}>{item.description}</p>
        <p>
          <b>Precio:</b> ${item.price}
        </p>

        <ItemCount
          stock={item.stock}
          initial={1}
          onAdd={(qty) => alert(`Agregaste ${qty} unidad(es)`)}
        />
      </div>
    </section>
  );
};

export default ItemDetail;
