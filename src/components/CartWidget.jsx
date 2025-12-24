function CartWidget() {
  const itemCount = 3; // valor fijo por ahora

  return (
    <button style={styles.button}>
      <span style={styles.icon} role="img" aria-label="Carrito">
        🛒
      </span>
      <span>{itemCount}</span>
    </button>
  );
}

const styles = {
  button: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    border: "1px solid #ddd",
    borderRadius: "999px",
    padding: "0.4rem 0.8rem",
    background: "white",
    cursor: "pointer",
  },
  icon: {
    fontSize: "1.2rem",
  },
};

export default CartWidget;
