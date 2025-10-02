"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  discount?: number
  category: string
  color: string
  stock: number
  image: string
  description?: string
}

interface ProductsContextType {
  products: Product[]
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (id: number, product: Partial<Product>) => void
  deleteProduct: (id: number) => void
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined)

// Initial products
const initialProducts: Product[] = [
  {
    id: 1,
    name: "Abaya Elegante Rose",
    image: "/elegant-pink-moroccan-abaya-modern.jpg",
    originalPrice: 500,
    price: 450,
    discount: 10,
    category: "Modern",
    color: "Rose",
    stock: 15,
  },
  {
    id: 2,
    name: "Abaya Classique Noire",
    image: "/elegant-black-moroccan-abaya-classic.jpg",
    originalPrice: 450,
    price: 405,
    discount: 10,
    category: "Classic",
    color: "Black",
    stock: 20,
  },
  {
    id: 3,
    name: "Abaya Moderne Beige",
    image: "/elegant-beige-moroccan-abaya-modern.jpg",
    originalPrice: 480,
    price: 432,
    discount: 10,
    category: "Modern",
    color: "Beige",
    stock: 12,
  },
]

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const savedProducts = localStorage.getItem("hijab-products")
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("hijab-products", JSON.stringify(products))
    }
  }, [products, isLoaded])

  const addProduct = (product: Omit<Product, "id">) => {
    const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1
    setProducts([...products, { ...product, id: newId }])
  }

  const updateProduct = (id: number, updatedProduct: Partial<Product>) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, ...updatedProduct } : p)))
  }

  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  return (
    <ProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductsContext)
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductsProvider")
  }
  return context
}
