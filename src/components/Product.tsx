import React from 'react';
import { IProduct } from '../App'; 


interface ProductProps {
  product: IProduct;
  handleAddToCart: (id: number) => void;
}

function Product({ product, handleAddToCart }: ProductProps) {
  return (
    <div>
      <h2>{product.title}</h2>
      <p>Price: {product.price}</p>
      <button onClick={() => handleAddToCart(product.id)}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;
