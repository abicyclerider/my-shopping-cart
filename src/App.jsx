import './App.css'
import { Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import { useState } from 'react'

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    const index = cart.findIndex((element) => element.product.id === product.id)

    if (index === -1) {
      setCart([...cart, {product: product, quantity: 1}])
    } else {
      setCart(cart.map((item, i) => 
        i === index 
          ? { product: item.product, quantity: item.quantity + 1 }
          : item
      ))
    }
  }

  console.log('Cart state:', cart)
  
  return (
    <div>
      <h1>My Shopping Cart App</h1>
      <Navbar />
      <Outlet context={{ addToCart, cart}} />
    </div>
  )
}

export default App
