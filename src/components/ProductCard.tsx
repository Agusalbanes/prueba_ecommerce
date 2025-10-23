"use client"

import { useState } from "react"
import { Heart, ShoppingCart } from "lucide-react"
import { useCart } from "../context/CartContext"

interface Product {
  _id: string
  name: string
  price: number
  description: string
  image: string
  category: string
  stock: number
  sizes?: string[]
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [showSizeSelector, setShowSizeSelector] = useState(false)
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setShowSizeSelector(true)
      return
    }

    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize || undefined,
    })

    setShowSizeSelector(false)
    setSelectedSize("")
  }

  return (
    <div className="group relative bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Like Button */}
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="absolute top-3 right-3 p-2 bg-card/80 backdrop-blur-sm rounded-full hover:bg-card transition-colors"
        >
          <Heart className={`w-5 h-5 ${isLiked ? "fill-primary text-primary" : "text-foreground"}`} />
        </button>

        {/* Stock Badge */}
        {product.stock < 5 && product.stock > 0 && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
            ¡Últimas unidades!
          </div>
        )}

        {product.stock === 0 && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-foreground text-background text-xs font-medium rounded-full">
            Agotado
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-medium text-foreground text-balance line-clamp-1">{product.name}</h3>
          <p className="text-sm text-muted-foreground text-pretty line-clamp-2 mt-1">{product.description}</p>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-foreground">${product.price.toFixed(2)}</span>
          <span className="text-xs text-muted-foreground uppercase">{product.category}</span>
        </div>

        {/* Size Selector */}
        {showSizeSelector && product.sizes && (
          <div className="space-y-2">
            <p className="text-sm font-medium">Selecciona una talla:</p>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    selectedSize === size
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-primary/20"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full py-2.5 bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          {product.stock === 0 ? "Agotado" : "Agregar al Carrito"}
        </button>
      </div>
    </div>
  )
}
