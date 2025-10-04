export function ProductList({ children }) {
  return (
    <>
      <h2>Products</h2>
      <div style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
        {children}
      </div>
    </>
  );
}
