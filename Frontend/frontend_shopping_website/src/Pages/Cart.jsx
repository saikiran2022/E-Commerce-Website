// src/Pages/Cart.jsx
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

const Cart = () => {
  const { 
    cartItems, 
    cartCount, 
    removeFromCart, 
    updateQuantity,
    clearCart 
  } = useContext(CartContext)

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price * item.quantity), 
    0
  )
  const shipping = subtotal > 5000 ? 0 : 100
  const tax = subtotal * 0.18
  const total = subtotal + shipping + tax

  return (
    <div className="container mx-auto px-4 py-10">
      {/* Back to Home Button */}
      <Link
        to="/"
        className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-semibold text-sm mb-6 transition-colors"
      >
        ← Back to Home
      </Link>

      <h1 className="text-4xl font-bold mb-10 text-gray-800 text-center">Your Cart</h1>
      
      {cartCount === 0 ? (
        <div className="text-center py-20 bg-white rounded-lg shadow-md">
          <div className="text-7xl mb-6">🛒</div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Browse products and add your favorites to the cart.</p>
          <Link
            to="/"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-full shadow-lg transition"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="hidden md:grid grid-cols-12 bg-gray-100 p-5 border-b text-gray-600 text-sm font-medium">
                <div className="col-span-6">Product</div>
                <div className="col-span-2">Price</div>
                <div className="col-span-2">Quantity</div>
                <div className="col-span-2">Total</div>
              </div>

              {cartItems.map(item => (
                <div key={item.id} className="p-5 border-b last:border-none grid grid-cols-2 md:grid-cols-12 gap-4 items-center">
                  <div className="col-span-2 md:col-span-1">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-20 object-cover rounded-md border"
                    />
                  </div>
                  <div className="col-span-4 md:col-span-5">
                    <h3 className="font-semibold text-gray-800 mb-1">{item.name}</h3>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="col-span-6 md:col-span-2 text-gray-700">Rs.{item.price}</div>
                  <div className="col-span-6 md:col-span-2">
                    <div className="flex items-center border rounded-md overflow-hidden w-fit">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg"
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span className="px-4 py-1 text-base">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-lg"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="col-span-6 md:col-span-2 font-medium text-gray-900">Rs.{item.price * item.quantity}</div>
                </div>
              ))}

              <div className="p-5 flex justify-end">
                <button 
                  onClick={clearCart}
                  className="text-red-600 hover:text-red-800 font-semibold"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="sticky top-4">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Order Summary</h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal ({cartCount} items)</span>
                  <span>Rs.{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `Rs.${shipping}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (18%)</span>
                  <span>Rs.{tax.toFixed(2)}</span>
                </div>
                <div className="border-t pt-4 flex justify-between text-base font-semibold text-gray-800">
                  <span>Total</span>
                  <span>Rs.{total.toFixed(2)}</span>
                </div>
              </div>

              <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg shadow transition">
                Proceed to Checkout
              </button>

              <div className="mt-4 text-center text-sm text-gray-500">
                or <Link to="/" className="text-indigo-600 hover:underline">Continue Shopping</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
