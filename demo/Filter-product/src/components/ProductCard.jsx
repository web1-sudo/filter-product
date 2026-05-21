export default function ProductCard({ product }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        marginBottom: "10px"
      }}
    >
      <h2>{product.name}</h2>

      <p>Type: {product.type}</p>

      <p>Door: {product.door}</p>

      <p>Power: {product.power}</p>

      <p>
        Features: {product.features.join(", ")}
      </p>
    </div>
  );
}