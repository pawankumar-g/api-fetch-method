import React, { useEffect, useState } from 'react';
import './Api.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiUrl = 'https://fakestoreapi.com/products';

    const fetchProducts = async () => {
      try {
        const response = await fetch(apiUrl);
        const jsonData = await response.json();
        setProducts(jsonData);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1>Product Catalog</h1>
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="grid">
          {products.map((product) => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p className="price">₹{product.price}</p>
              <p className="category">{product.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
