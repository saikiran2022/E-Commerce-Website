import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import Navbar from './Navbar';
import Carousel from '../components/Carousel';

const products = [
  {
    id: 1,
    name: 'Premium Headphones',
    description: 'Noise-cancelling wireless headphones',
    price: 2000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBoOlFSP3xNpi6o69M3v0ylev_6izdpjT2nQ&s'
  },
  {
    id: 2,
    name: 'Smart Watch',
    description: 'Fitness tracker with heart rate monitor',
    price: 3000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRprFj5Z3X7CzwHU6DV00VaibA-TCNrY-20w&s'
  },
  {
    id: 3,
    name: 'Wireless Speaker',
    description: '360° immersive sound experience',
    price: 4000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyQ1huS8-IZR2FzfByXKaR3CSsEMQpt-pYgA&s',
  },
  {
    id: 4,
    name: 'DSLR Camera',
    description: '24.2MP sensor with 4K video',
    price: 6000,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4EgHK2SzRhjuh4GtM2EBowl2umil3-glq5g&s',
  },
  {
    id: 5,
    name: 'Gaming Laptop',
    description: 'RTX 3080 with 240Hz display',
    price: 7000,
    image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW4xaYcdxPCxuQuiL0t8KkcDsCnHc_T0_VQQ&s',
  },
];

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar onSearch={setSearchQuery} />
      <Carousel />

      {/* Hero Section */}
      <div className="relative text-center py-16 md:py-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-black/5"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            Welcome to <span className="text-yellow-300 drop-shadow-lg">ShopEasy</span>
          </h1>
          <p className="mt-4 text-xl max-w-2xl mx-auto font-light">
            Discover premium products at unbeatable prices ✨
          </p>
        </div>
      </div>

      {/* Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Featured Products
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            Curated selection of our best-selling items
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              className="transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 py-16 my-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Join Our Newsletter
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Get exclusive deals and new product alerts
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
              <input 
                type="email" 
                placeholder="Your email address"
                className="flex-grow px-5 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center space-x-6 mb-8">
            {['facebook', 'twitter', 'instagram', 'pinterest'].map((social) => (
              <a 
                key={social} 
                href="#" 
                className="text-gray-400 hover:text-white transition-colors"
                aria-label={social}
              >
                <div className="h-10 w-10 bg-gray-800 rounded-full flex items-center justify-center">
                  <span className="font-semibold">{social.charAt(0).toUpperCase()}</span>
                </div>
              </a>
            ))}
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} ShopEasy. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;