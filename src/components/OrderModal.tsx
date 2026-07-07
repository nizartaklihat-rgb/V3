'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Product } from '@/lib/supabase'
import { X, CheckCircle, Loader2 } from 'lucide-react'

interface OrderModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
}

export default function OrderModal({ product, isOpen, onClose }: OrderModalProps) {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_phone: '',
    customer_city: '',
    customer_address: '',
    quantity: 1,
    size: product?.size || 'L',
    notes: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_id: product?.id,
          product_name: product?.name || 'Oversized Tee',
          ...formData,
          total_price: (product?.price || 199) * formData.quantity,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order')
      }

      setIsSuccess(true)
      setTimeout(() => {
        onClose()
        setIsSuccess(false)
        setFormData({
          customer_name: '',
          customer_phone: '',
          customer_city: '',
          customer_address: '',
          quantity: 1,
          size: product?.size || 'L',
          notes: '',
        })
      }, 3000)
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!product) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-brand-dark border border-brand-mid w-full max-w-lg max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-brand-mid">
                <div>
                  <h3 className="text-xl font-bold tracking-tight">Place Order</h3>
                  <p className="text-sm text-brand-light/50 mt-1">
                    {product.name} - {product.size}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center hover:bg-brand-gray transition-colors"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 text-center"
                >
                  <CheckCircle size={64} className="mx-auto mb-6 text-green-500" />
                  <h4 className="text-2xl font-bold mb-2">Order Placed!</h4>
                  <p className="text-brand-light/60">
                    We will contact you soon to confirm your order.
                  </p>
                  <p className="text-sm text-brand-accent mt-4">
                    Payment on delivery: {product.price * formData.quantity} MAD
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  {/* Product Summary */}
                  <div className="flex items-center gap-4 p-4 bg-brand-gray/50">
                    <div className={`w-16 h-20 ${
                      product.color === 'white' ? 'bg-white' : 'bg-brand-mid'
                    } flex items-center justify-center`}>
                      <span className="text-xl font-bold opacity-20">L</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-sm text-brand-light/50">Size: {product.size}</p>
                    </div>
                    <p className="text-lg font-bold text-brand-accent">{product.price} MAD</p>
                  </div>

                  {/* Size Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Size</label>
                    <div className="flex gap-2">
                      {['M', 'L', 'XL'].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setFormData({ ...formData, size })}
                          className={`flex-1 py-3 text-sm font-medium transition-all ${
                            formData.size === size
                              ? 'bg-brand-accent text-brand-black'
                              : 'bg-brand-gray text-brand-light/60 hover:text-brand-light border border-brand-mid'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Quantity</label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, quantity: Math.max(1, formData.quantity - 1) })}
                        className="w-12 h-12 bg-brand-gray flex items-center justify-center text-xl hover:bg-brand-mid transition-colors"
                      >
                        -
                      </button>
                      <span className="text-xl font-bold w-12 text-center">{formData.quantity}</span>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, quantity: Math.min(10, formData.quantity + 1) })}
                        className="w-12 h-12 bg-brand-gray flex items-center justify-center text-xl hover:bg-brand-mid transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.customer_name}
                        onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.customer_phone}
                        onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                        placeholder="06XXXXXXXX"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">City *</label>
                      <select
                        required
                        value={formData.customer_city}
                        onChange={(e) => setFormData({ ...formData, customer_city: e.target.value })}
                      >
                        <option value="">Select your city</option>
                        <option value="Casablanca">Casablanca</option>
                        <option value="Rabat">Rabat</option>
                        <option value="Marrakech">Marrakech</option>
                        <option value="Fes">Fes</option>
                        <option value="Tangier">Tangier</option>
                        <option value="Agadir">Agadir</option>
                        <option value="Meknes">Meknes</option>
                        <option value="Oujda">Oujda</option>
                        <option value="Kenitra">Kenitra</option>
                        <option value="Tetouan">Tetouan</option>
                        <option value="Safi">Safi</option>
                        <option value="Mohammedia">Mohammedia</option>
                        <option value="Khouribga">Khouribga</option>
                        <option value="El Jadida">El Jadida</option>
                        <option value="Beni Mellal">Beni Mellal</option>
                        <option value="Nador">Nador</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Address *</label>
                      <textarea
                        required
                        value={formData.customer_address}
                        onChange={(e) => setFormData({ ...formData, customer_address: e.target.value })}
                        placeholder="Your full delivery address"
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Notes (optional)</label>
                      <textarea
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Any special instructions?"
                        rows={2}
                      />
                    </div>
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                      {error}
                    </div>
                  )}

                  {/* Total & Submit */}
                  <div className="border-t border-brand-mid pt-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-brand-light/60">Total</span>
                      <span className="text-2xl font-bold text-brand-accent">
                        {product.price * formData.quantity} MAD
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-brand-light/40">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      <span>Pay on delivery (Cash)</span>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-accent text-brand-black py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-brand-accent-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          PLACING ORDER...
                        </>
                      ) : (
                        'PLACE ORDER'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
