import React from "react";
import { Link } from "react-router-dom";

//? Providing Link tothe dyanamic routes
const PRODUCTS = [
  { id: "prod-1", title: "product-1" },
  { id: "prod-2", title: "product-2" },
  { id: "prod-3", title: "product-3" },
];

const Products = () => {
  return (
    <>
      <h1>My Product Page</h1>
      <ul>
        {PRODUCTS.map((prod) => (
          <li key={prod.id}>
            <Link to={`/products/${prod.id}`}>{prod.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Products;
