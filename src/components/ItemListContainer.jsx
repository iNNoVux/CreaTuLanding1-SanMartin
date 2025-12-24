import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../services/productService";
import ItemList from "./ItemList";

const ItemListContainer = ({ greeting }) => {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProducts(categoryId)
      .then((res) => setItems(res))
      .finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <main style={{ padding: "22px 18px" }}>
      <h2 style={{ marginTop: 0 }}>{greeting}</h2>
      {loading ? <p>Cargando...</p> : <ItemList items={items} />}
    </main>
  );
};

export default ItemListContainer;
