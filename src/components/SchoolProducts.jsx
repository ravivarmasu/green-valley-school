
import ProductCard from "../components/ProductCard";

function SchoolProducts() {
  const products = [
    {
      id: 1,
      name: "School Bag",
      price: 850,
      image: "https://placehold.co/300x200?text=School+Bag",
      description: "Durable school bag for everyday use."
    },
    {
      id: 2,
      name: "Notebook Set",
      price: 250,
      image: "https://placehold.co/300x200?text=Notebooks",
      description: "A set of notebooks for classroom learning."
    },
    {
      id: 3,
      name: "Water Bottle",
      price: 300,
      image: "https://placehold.co/300x200?text=Water+Bottle",
      description: "Reusable water bottle for students."
    }
  ];

  return (
    <section className="school-products">
      <h2>School Products</h2>
      <p>Explore useful products for our students.</p>

      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            description={product.description}
          />
        ))}
      </div>
    </section>
  );
}

export default SchoolProducts;

