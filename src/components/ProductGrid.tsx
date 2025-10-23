"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "./ProductCard"
import { Loader2 } from "lucide-react"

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

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      // Reemplaza con tu URL del backend
      const response = await fetch("http://localhost:3000/api/products")

      if (!response.ok) {
        throw new Error("Error al cargar productos")
      }

      const data = await response.json()
      setProducts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
      // Datos de ejemplo para desarrollo
      setProducts([
        {
          _id: "1",
          name: "Vestido Floral",
          price: 89.99,
          description: "Vestido elegante con estampado floral",
          image: "/elegant-floral-dress-pastel-colors.jpg",
          category: "mujer",
          stock: 10,
          sizes: ["S", "M", "L", "XL"],
        },
        {
          _id: "2",
          name: "Camisa Lino",
          price: 59.99,
          description: "Camisa de lino premium",
          image: "/linen-shirt-pastel-beige.jpg",
          category: "hombre",
          stock: 15,
          sizes: ["S", "M", "L", "XL"],
        },
        {
          _id: "3",
          name: "Pantalón Palazzo",
          price: 79.99,
          description: "Pantalón palazzo de corte amplio",
          image: "/palazzo-pants-pastel-pink.jpg",
          category: "mujer",
          stock: 8,
          sizes: ["S", "M", "L", "XL"],
        },
        {
          _id: "4",
          name: "Blazer Oversize",
          price: 129.99,
          description: "Blazer oversize de corte moderno",
          image: "/oversized-blazer-pastel-beige.jpg",
          category: "mujer",
          stock: 12,
          sizes: ["S", "M", "L", "XL"],
        },
        {
          _id: "5",
          name: "Jeans Slim Fit",
          price: 69.99,
          description: "Jeans de corte slim fit",
          image: "/slim-fit-jeans-light-blue.jpg",
          category: "hombre",
          stock: 20,
          sizes: ["28", "30", "32", "34", "36"],
        },
        {
          _id: "6",
          name: "Bolso Tote",
          price: 49.99,
          description: "Bolso tote de cuero sintético",
          image: "/tote-bag-pastel-pink-leather.jpg",
          category: "accesorios",
          stock: 25,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const categories = [
    { id: "all", label: "Todo" },
    { id: "mujer", label: "Mujer" },
    { id: "hombre", label: "Hombre" },
    { id: "accesorios", label: "Accesorios" },
  ]

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif font-bold text-balance">Nuestra Colección</h2>
          <p className="text-muted-foreground text-pretty max-w-2xl mx-auto">
            Explora nuestra selección cuidadosamente curada de prendas y accesorios
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center gap-4 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-primary/20"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {error && (
          <div className="text-center py-8 text-muted-foreground">
            <p>Usando datos de ejemplo. Conecta tu backend en: src/components/ProductGrid.tsx</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p>No hay productos en esta categoría</p>
          </div>
        )}
      </div>
    </section>
  )
}
