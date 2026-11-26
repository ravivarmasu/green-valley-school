import { useState } from "react";
import ProductCard from "../components/ProductCard";
import "./SchoolProducts.css";

const products = [
  {
    id: 1,
    name: "School Bag",
    price: 850,
    category: "Bags",
    image: "https://placehold.co/300x220?text=School+Bag",
    description: "Strong and spacious school bag."
  },
  {
    id: 2,
    name: "Notebook Set",
    price: 250,
    category: "Stationery",
    image: "https://placehold.co/300x220?text=Notebook+Set",
    description: "Set of five notebooks."
  },
  {
    id: 3,
    name: "School Uniform",
    price: 750,
    category: "Uniform",
    image: "https://placehold.co/300x220?text=School+Uniform",
    description: "Comfortable daily school uniform."
  },
  {
    id: 4,
    name: "School Shoes",
    price: 650,
    category: "Footwear",
    image: "https://placehold.co/300x220?text=School+Shoes",
    description: "Durable black school shoes."
  },
  {
    id: 5,
    name: "Water Bottle",
    price: 300,
    category: "Accessories",
    image: "https://placehold.co/300x220?text=Water+Bottle",
    description: "Reusable water bottle."
  },
  {
    id: 6,
    name: "Lunch Box",
    price: 400,
    category: "Accessories",
    image: "https://placehold.co/300x220?text=Lunch+Box",
    description: "Leak-resistant lunch box."
  },
  {
    id: 7,
    name: "Pencil Box",
    price: 150,
    category: "Stationery",
    image: "https://placehold.co/300x220?text=Pencil+Box",
    description: "Organize your stationery."
  },
  {
    id: 8,
    name: "Geometry Box",
    price: 120,
    category: "Stationery",
    image: "https://placehold.co/300x220?text=Geometry+Box",
    description: "Geometry tools for mathematics."
  },
  {
    id: 9,
    name: "Pen Set",
    price: 100,
    category: "Stationery",
    image: "https://placehold.co/300x220?text=Pen+Set",
    description: "Pack of ten smooth-writing pens."
  },
  {
    id: 10,
    name: "Pencil Pack",
    price: 60,
    category: "Stationery",
    image: "https://placehold.co/300x220?text=Pencil+Pack",
    description: "Pack of ten writing pencils."
  },
  {
    id: 11,
    name: "School Socks",
    price: 100,
    category: "Uniform",
    image: "https://placehold.co/300x220?text=School+Socks",
    description: "Comfortable school socks."
  },
  {
    id: 12,
    name: "Drawing Book",
    price: 90,
    category: "Stationery",
    image: "https://placehold.co/300x220?text=Drawing+Book",
    description: "Drawing book for creative activities."
  },
  {
    id: 13,
    name: "Color Pencils",
    price: 180,
    category: "Stationery",
    image: "https://placehold.co/300x220?text=Color+Pencils",
    description: "Color pencil set for artwork."
  },
  {
    id: 14,
    name: "Raincoat",
    price: 500,
    category: "Accessories",
    image: "https://placehold.co/300x220?text=Raincoat",
    description: "Rain protection for school days."
  },
  {
    id: 15,
    name: "ID Card Holder",
    price: 50,
    category: "Accessories",
    image: "https://placehold.co/300x220?text=ID+Card+Holder",
    description: "Holder for your school identity card."
  }
];

function SchoolProducts() {
  const [search, setSearch] = useState("");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("schoolCart")) || [];
    } catch {
      return [];
    }
  });

  const [showCheckout, setShowCheckout] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  function updateCart(updatedCart) {
    setCart(updatedCart);
    localStorage.setItem("schoolCart", JSON.stringify(updatedCart));
  }

  function addToCart(product) {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      updateCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      updateCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function changeQuantity(productId, amount) {
    const updatedCart = cart
      .map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedCart);
  }

  function removeFromCart(productId) {
    updateCart(cart.filter((item) => item.id !== productId));
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function placeOrder(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    const order = {
      orderId: "GVS" + Date.now(),
      customerName: formData.get("customerName"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      items: cart,
      total: totalPrice,
      orderDate: new Date().toLocaleString()
    };

    try {
      const previousOrders = JSON.parse(
        localStorage.getItem("schoolOrders") || "[]"
      );

      localStorage.setItem(
        "schoolOrders",
        JSON.stringify([...previousOrders, order])
      );

      setLastOrder(order);
      updateCart([]);
      setShowCheckout(false);
      event.target.reset();
    } catch {
      alert("Unable to save your order. Please try again.");
    }
  }

  return (
    <div className="shopping-page">
      <header className="shopping-header">
        <div>
          <h1>Green Valley School Store</h1>
          <p>Everything you need for your school day!</p>
        </div>

        <a href="#shopping-cart" className="cart-link">
          My Cart ({cartCount})
        </a>
      </header>

      <section className="shopping-search">
        <h2>Shop School Essentials</h2>

        <input
          type="text"
          placeholder="Search school products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </section>

      <section className="shopping-products">
        <h2>Our Products ({filteredProducts.length})</h2>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))
          ) : (
            <p>No products found. Try another search.</p>
          )}
        </div>
      </section>

      <section className="shopping-cart" id="shopping-cart">
        <h2>My Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty. Add some school products!</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price} × {item.quantity}</p>
                </div>

                <div className="quantity-controls">
                  <button onClick={() => changeQuantity(item.id, -1)}>
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button onClick={() => changeQuantity(item.id, 1)}>
                    +
                  </button>

                  <button
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <h3 className="cart-total">
              Total Amount: ₹{totalPrice}
            </h3>

            <button
              className="checkout-button"
              onClick={() => setShowCheckout(!showCheckout)}
            >
              {showCheckout ? "Close Checkout" : "Proceed to Order"}
            </button>
          </>
        )}
      </section>

      {showCheckout && cart.length > 0 && (
        <section className="checkout-section">
          <h2>Place Your Order</h2>

          <form onSubmit={placeOrder}>
            <label>Customer Name</label>
            <input
              type="text"
              name="customerName"
              placeholder="Enter your name"
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              pattern="[0-9]{10}"
              title="Enter a 10-digit phone number"
              required
            />

            <label>Delivery Address</label>
            <textarea
              name="address"
              placeholder="Enter your full address"
              required
            />

            <h3>Order Total: ₹{totalPrice}</h3>

            <button type="submit" className="checkout-button">
              Confirm and Place Order
            </button>
          </form>
        </section>
      )}

      {lastOrder && (
        <section className="order-success">
          <h2>Order Placed Successfully!</h2>
          <p>Thank you, {lastOrder.customerName}.</p>
          <p>Your Order ID: <strong>{lastOrder.orderId}</strong></p>
          <p>Total: ₹{lastOrder.total}</p>
          <p>Your order has been saved in this browser.</p>

          <button onClick={() => setLastOrder(null)}>
            Continue Shopping
          </button>
        </section>
      )}
    </div>
  );
}

export default SchoolProducts;