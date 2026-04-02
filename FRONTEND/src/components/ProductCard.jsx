import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <h3>{product.brand} {product.model}</h3>
      <div className="price">${product.price_usd}</div>
      
      <p><strong>Release:</strong> {product.release_year}</p>
      <p><strong>Display:</strong> {product.display_size_inches}"</p>
      <p><strong>Memory:</strong> {product.ram_gb}GB RAM / {product.storage_gb}GB</p>
      <p><strong>OS:</strong> {product.os}</p>
      <p><strong>Battery:</strong> {product.battery_capacity_mah} mAh</p>
      <p><strong>Network:</strong> {product.is_5g_supported ? '5G Ready' : '4G LTE'}</p>
    </div>
  );
};

export default ProductCard;
