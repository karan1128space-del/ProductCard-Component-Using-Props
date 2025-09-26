import React from "react";
import "./App.css";

function ProductCard({ name, price, status }) {
  const isInStock = status.toLowerCase().includes("in");
  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>Price: ${price}</p>
      <p className={isInStock ? "in" : "out"}>Status: {status}</p>
    </div>
  );
}

function App() {
  const products = [
    { id: 1, name: "Wireless Mouse", price: "25.99", status: "In Stock" },
    { id: 2, name: "Keyboard", price: "45.50", status: "Out of Stock" },
    { id: 3, name: "Monitor", price: "199.99", status: "In Stock" }
  ];

  return (
    <div className="app">
      <h2>Products List</h2>
      <div className="product-list">
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </div>
    </div>
  );
}

export default App;
  .app {
  border: 1px solid black;
  padding: 20px;
  text-align: center;
  font-family: Arial, sans-serif;
  max-width: 800px;
  margin: 30px auto;
  background: white;
}

.product-list {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 15px;
  flex-wrap: wrap;
}

.product-card {
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 15px;
  width: 180px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  background: #fafafa;
}

.product-card h3 {
  margin: 0 0 10px 0;
  font-weight: bold;
}

.product-card .in {
  color: green;
  font-weight: bold;
}

.product-card .out {
  color: red;
  font-weight: bold;
}
