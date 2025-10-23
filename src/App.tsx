"use client"

import { useState } from "react"
import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { ProductGrid } from "./components/ProductGrid"
import { Cart } from "./components/Cart"
import { Footer } from "./components/Footer"
import { AuthModal } from "./components/AuthModal"
import { CartProvider } from "./context/CartContext"
import { AuthProvider } from "./context/AuthContext"

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-background">
          <Header onCartClick={() => setIsCartOpen(true)} onAuthClick={() => setIsAuthOpen(true)} />
          <main className="flex-1">
            <Hero />
            <ProductGrid />
          </main>
          <Footer />
          <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
          <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
