'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { supabase, Product } from '@/lib/supabase'

interface ProductSectionProps {
  onOrder: (product: Product) => void
}

export default function ProductSection({ onOrder }: ProductSectionProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedColor, setSelectedColor] = useState<'all' | 'black' | 'white'>('all')

  useEffect(() => {
    fetchProducts()
  }, [])

  async function fetchProducts() {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('in_stock', true)
        .order('created_at', { ascending: false })

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      console.error('Error fetching products:', error)
      // Use fallback products if database is empty
      setProducts(getFallbackProducts())
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = selectedColor === 'all'
    ? products
    : products.filter(p => p.color === selectedColor)

  // Group products by color for display
  const blackProducts = products.filter(p => p.color === 'black')
  const whiteProducts = products.filter(p => p.color === 'white')

  return (
    <section id="products" className="relative z-10 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-xs font-mono tracking-[0.3em] uppercase text-brand-accent/80 mb-4 block">
            The Collection
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[-0.04em] mb-6">
            CHOOSE YOUR SHADE
          </h2>
          <p className="text-brand-light/50 max-w-md mx-auto">
            Premium heavyweight oversized tees. 100% cotton. Built to last.
          </p>
        </motion.div>

        {/* Color Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {[
            { value: 'all', label: 'All' },
            { value: 'black', label: 'Black' },
            { value: 'white', label: 'White' },
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => setSelectedColor(filter.value as any)}
              className={`px-6 py-2.5 text-sm font-medium tracking-wide transition-all ${
                selectedColor === filter.value
                  ? 'bg-brand-accent text-brand-black'
                  : 'bg-brand-gray text-brand-light/60 hover:text-brand-light border border-brand-mid'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-brand-gray/50 h-[500px] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onOrder={onOrder}
              />
            ))}
          </div>
        )}

        {/* If no products from DB, show featured sections */}
        {products.length === 0 && !loading && (
          <div className="space-y-32">
            <FeaturedSection
              color="black"
              title="NOIR"
              subtitle="The essential black oversized tee"
              description="Heavyweight 280gsm cotton. Relaxed drop-shoulder fit. The foundation of any wardrobe."
              onOrder={() => onOrder(getFallbackProducts()[0])}
            />
            <FeaturedSection
              color="white"
              title="BLANC"
              subtitle="The essential white oversized tee"
              description="Same premium construction. Clean, crisp, and effortless. Pairs with everything."
              onOrder={() => onOrder(getFallbackProducts()[3])}
            />
          </div>
        )}
      </div>
    </section>
  )
}

function ProductCard({
  product,
  index,
  onOrder,
}: {
  product: Product
  index: number
  onOrder: (product: Product) => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group product-card"
    >
      {/* Product Image */}
      <div className={`relative overflow-hidden mb-6 aspect-[3/4] ${
        product.color === 'white' ? 'bg-brand-gray' : 'bg-brand-dark'
      }`}>
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className={`w-32 h-40 ${
              product.color === 'white' ? 'bg-white' : 'bg-brand-mid'
            } shadow-2xl transform group-hover:scale-105 transition-transform duration-700`}>
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-4xl font-bold tracking-tighter opacity-20">L</span>
              </div>
            </div>
          </div>
        )}

        {/* Quick view overlay */}
        <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={() => onOrder(product)}
            className="bg-brand-accent text-brand-black px-6 py-3 text-sm font-bold tracking-[0.15em] uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
          >
            ORDER NOW
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold tracking-tight">{product.name}</h3>
          <div className={`w-4 h-4 rounded-full border ${
            product.color === 'white'
              ? 'bg-white border-brand-mid'
              : 'bg-brand-dark border-brand-mid'
          }`} />
        </div>
        <p className="text-sm text-brand-light/50">Size: {product.size}</p>
        <p className="text-xl font-bold text-brand-accent">{product.price} MAD</p>
      </div>
    </motion.div>
  )
}

function FeaturedSection({
  color,
  title,
  subtitle,
  description,
  onOrder,
}: {
  color: 'black' | 'white'
  title: string
  subtitle: string
  description: string
  onOrder: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
        color === 'white' ? 'lg:direction-rtl' : ''
      }`}
    >
      {/* Image */}
      <div className={`relative aspect-[3/4] overflow-hidden ${
        color === 'white' ? 'bg-brand-gray lg:order-2' : 'bg-brand-dark'
      }`}>
        <div className="w-full h-full flex items-center justify-center">
          <div className={`w-48 h-64 ${
            color === 'white' ? 'bg-white' : 'bg-brand-mid'
          } shadow-2xl transform hover:scale-105 transition-transform duration-700`}>
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-6xl font-bold tracking-tighter opacity-10">L</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={`space-y-6 ${color === 'white' ? 'lg:order-1 lg:text-right' : ''}`}>
        <span className="text-xs font-mono tracking-[0.3em] uppercase text-brand-accent/80">
          {subtitle}
        </span>
        <h3 className="text-5xl md:text-6xl font-bold tracking-[-0.04em]">{title}</h3>
        <p className="text-brand-light/60 text-lg leading-relaxed max-w-md">
          {description}
        </p>
        <div className="flex items-center gap-4 pt-4">
          <span className="text-2xl font-bold text-brand-accent">199 MAD</span>
          <button
            onClick={onOrder}
            className="bg-brand-accent text-brand-black px-6 py-3 text-sm font-bold tracking-[0.15em] uppercase hover:bg-brand-accent-light transition-colors"
          >
            ORDER NOW
          </button>
        </div>
        <div className="flex items-center gap-6 pt-4 text-sm text-brand-light/40">
          <span>100% Cotton</span>
          <span className="w-1 h-1 bg-brand-light/20 rounded-full" />
          <span>280gsm</span>
          <span className="w-1 h-1 bg-brand-light/20 rounded-full" />
          <span>Oversized Fit</span>
        </div>
      </div>
    </motion.div>
  )
}

function getFallbackProducts(): Product[] {
  return [
    {
      id: '1',
      name: 'Oversized Tee - Noir',
      description: 'Premium heavyweight oversized t-shirt in classic black',
      price: 199,
      color: 'black',
      size: 'M',
      image_url: '',
      category: 'oversized-tee',
      in_stock: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Oversized Tee - Noir',
      description: 'Premium heavyweight oversized t-shirt in classic black',
      price: 199,
      color: 'black',
      size: 'L',
      image_url: '',
      category: 'oversized-tee',
      in_stock: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Oversized Tee - Noir',
      description: 'Premium heavyweight oversized t-shirt in classic black',
      price: 199,
      color: 'black',
      size: 'XL',
      image_url: '',
      category: 'oversized-tee',
      in_stock: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '4',
      name: 'Oversized Tee - Blanc',
      description: 'Premium heavyweight oversized t-shirt in clean white',
      price: 199,
      color: 'white',
      size: 'M',
      image_url: '',
      category: 'oversized-tee',
      in_stock: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '5',
      name: 'Oversized Tee - Blanc',
      description: 'Premium heavyweight oversized t-shirt in clean white',
      price: 199,
      color: 'white',
      size: 'L',
      image_url: '',
      category: 'oversized-tee',
      in_stock: true,
      created_at: new Date().toISOString(),
    },
    {
      id: '6',
      name: 'Oversized Tee - Blanc',
      description: 'Premium heavyweight oversized t-shirt in clean white',
      price: 199,
      color: 'white',
      size: 'XL',
      image_url: '',
      category: 'oversized-tee',
      in_stock: true,
      created_at: new Date().toISOString(),
    },
  ]
}
