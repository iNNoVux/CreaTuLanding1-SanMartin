import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main style={{ padding: "22px 18px" }}>
      <h2>Página no encontrada (404)</h2>
      <Link to="/">Volver al inicio</Link>
    </main>
  );
};

export default NotFound;
