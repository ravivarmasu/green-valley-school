
function ProductCard({ name, price, image, description }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p>{description}</p>

      <h4>Price: ₹{price}</h4>
    </div>
  );
}

export default ProductCard;
