import React, { useState } from 'react';
import './App.css';
import Product from './components/Product';

export interface IProduct {
  id: number;
  title: string;
  price: number;
}

function App() {
  // state with type annotation
  const [products, setProducts] = useState<IProduct[]>([
    {
      id: 1,
      title: 'IPhone',
      price: 3000,
    },
    {
      id: 2,
      title: 'Macbook',
      price: 4000,
    }
  ]);
  //  function with type annotation 
  function handleAddToCart(id: number): void {
    console.log('Clicked product id:', id)
  }
  return (
    <>
    {
      products.map((product) =>(
        <Product
          key = {product.id}
          product = {product} handleAddToCart = {handleAddToCart}
          
          
          />
      ))
    }
    
    </>
  );
}

export default App;
