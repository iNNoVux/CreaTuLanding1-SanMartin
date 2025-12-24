import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import ItemDetail from "./ItemDetail";

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProductById(itemId)
      .then((res) => setItem(res))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading)
    return (
      <main style={{ padding: "22px 18px" }}>
        <p>Cargando detalle...</p>
      </main>
    );

  if (!item)
    return (
      <main style={{ padding: "22px 18px" }}>
        <p>Producto no encontrado.</p>
      </main>
    );

  return (
    <main style={{ padding: "22px 18px" }}>
      <ItemDetail item={item} />
    </main>
  );
};

export default ItemDetailContainer;
