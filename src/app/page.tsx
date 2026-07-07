'use client'

import { useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ProductSection from '@/components/ProductSection'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import OrderModal from '@/components/OrderModal'
import { Product } from '@/lib/supabase'

// Dynamic import for 3D scene to avoid SSR issues
const Scene3D = dynamic(() => import('@/components/Scene3D'), {
  ssr: false,
  loading: () => (
    <div className="canvas-container bg-brand-black" />
  ),
})

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)

  // Handle scroll for 3D scene
  const handleScroll = useCallback(() => {
    const scrollTop = window.scrollY
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    const progress = Math.min(scrollTop / docHeight, 1)
    setScrollProgress(progress)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2000)
    return () => clearTimeout(timer)
  }, [])

  const handleOrder = (product: Product) => {
    setSelectedProduct(product)
    setIsOrderModalOpen(true)
  }

  return (
    <>
      {/* Loading Screen */}
      <div className={`loading-screen ${isLoaded ? 'hidden' : ''}`}>
        <div className="text-center">
          <div className="w-16 h-16 bg-brand-accent flex items-center justify-center mx-auto mb-6">
            <span className="text-brand-black text-2xl font-bold tracking-tighter">L</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-accent animate-pulse" />
            <span className="text-xs font-mono tracking-[0.3em] uppercase text-brand-light/50">
              Loading Experience
            </span>
          </div>
        </div>
      </div>

      {/* 3D Scene */}
      <Scene3D scrollProgress={scrollProgress} />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative">
        {/* Hero Section */}
        <Hero scrollProgress={scrollProgress} />

        {/* Products Section */}
        <ProductSection onOrder={handleOrder} />

        {/* About Section */}
        <About />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Order Modal */}
      <OrderModal
        product={selectedProduct}
        isOpen={isOrderModalOpen}
        onClose={() => {
          setIsOrderModalOpen(false)
          setSelectedProduct(null)
        }}
      />
    </>
  )
}
