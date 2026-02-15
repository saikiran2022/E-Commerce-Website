// src/components/ProductCard.jsx
import React, { useContext } from 'react';
import { CartContext } from '../Context/CartContext';
     

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
      <p className="text-sm text-gray-500 mb-2">{product.description}</p>
      <p className="text-indigo-600 font-bold text-lg mb-4">Rs.{product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md transition duration-200"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
