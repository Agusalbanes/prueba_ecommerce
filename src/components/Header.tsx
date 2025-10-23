"use client"

import { ShoppingBag, Search, Menu, User, LogOut } from "lucide-react"
import { useCart } from "../context/CartContext"
import { useAuth } from "../context/AuthContext"
import { useState } from "react"

interface HeaderProps {
  onCartClick: () => void
  onAuthClick: () => void
}

export function Header({ onCartClick, onAuthClick }: HeaderProps) {
  const { itemCount } = useCart()
  const { user, logout } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-serif font-bold text-foreground">Boutique</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Novedades
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Mujer
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Hombre
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Accesorios
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
              Rebajas
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <div className="relative">
              <button
                onClick={() => (user ? setShowUserMenu(!showUserMenu) : onAuthClick())}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <User className="w-5 h-5" />
              </button>
              {user && showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg py-2">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-sm font-medium text-foreground">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <button
                    onClick={() => {
                      logout()
                      setShowUserMenu(false)
                    }}
                    className="w-full px-4 py-2 text-left text-sm hover:bg-muted transition-colors flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Cerrar sesión
                  </button>
                </div>
              )}
            </div>
            <button onClick={onCartClick} className="relative p-2 hover:bg-muted rounded-lg transition-colors">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
