import ProductList from './features/products/components/ProductList'
import CartSummary from './features/products/components/CartSummary'
import { useState } from 'react'

export default function App() {
  const [cart, setCart] = useState([])

  const handleAddToCart = (product) => {
    setCart(prev => [...prev, product])
  }

  const handleClearCart = () => {
    setCart([])
  }

  return (
    <>
      <ProductList onAddToCart={handleAddToCart} />
      <CartSummary cart={cart} onClearCart={handleClearCart} />
    </>
  )
}