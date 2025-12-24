import { Link } from "react-router-dom";

const ItemCard = ({ item }) => {
  return (
    <article
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
        padding: "12px",
      }}
    >
      <img
        src={item.img}
        alt={item.title}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h3 style={{ margin: "10px 0 6px" }}>{item.title}</h3>
      <p style={{ margin: "0 0 10px", color: "#444" }}>${item.price}</p>

      <Link to={`/item/${item.id}`} style={{ textDecoration: "none" }}>
        Ver detalle
      </Link>
    </article>
  );
};

export default ItemCard;
