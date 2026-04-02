import { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from './components/ProductCard';
import AddProductForm from './components/AddProductForm';

function App() {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/products');
      setProducts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch products. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (productData) => {
    try {
      const response = await axios.post('http://localhost:5000/products', productData);
      setProducts([...products, response.data]);
      setIsModalOpen(false);
    } catch (err) {
      alert('Error adding product: ' + err.message);
      console.error(err);
    }
  };

  return (
    <div className="container">
      <header>
        <div>
          <h1>Product Database</h1>
          <p>Simple and clean dashboard</p>
        </div>
        <button className="btn" onClick={() => setIsModalOpen(true)}>Add Product</button>
      </header>

      <main>
        {loading && <p>Loading products...</p>}
        
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        {!loading && !error && (
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id || product._id} product={product}/>
            ))}
          </div>
        )}
      </main>

      {isModalOpen && (
        <AddProductForm 
          onSubmit={handleAddProduct} 
          onCancel={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
}

export default App;
