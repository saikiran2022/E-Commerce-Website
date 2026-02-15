import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Login from './Pages/Login'
import Register from './Pages/Register'

const App = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
