'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Package, 
  ShoppingCart, 
  Upload, 
  Plus, 
  Edit, 
  Trash2, 
  LogOut, 
  Eye,
  CheckCircle,
  Clock,
  Truck,
  Loader2,
  X,
  Image as ImageIcon
} from 'lucide-react'
import { supabase, Product, Order } from '@/lib/supabase'

export default function AdminPage() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products')
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddProduct, setShowAddProduct] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [uploading, setUploading] = useState(false)

  // Check authentication
  useEffect(() => {
    const isAuth = sessionStorage.getItem('lmajhol_admin') === 'true'
    if (!isAuth) {
      router.push('/admin/login')
    } else {
      setIsAuthenticated(true)
      fetchData()
    }
  }, [router])

  async function fetchData() {
    setLoading(true)
    try {
      const [productsRes, ordersRes] = await Promise.all([
        supabase.from('products').select('*').order('created_at', { ascending: false }),
        supabase.from('orders').select('*').order('created_at', { ascending: false }),
      ])

      if (productsRes.data) setProducts(productsRes.data)
      if (ordersRes.data) setOrders(ordersRes.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  function handleLogout() {
    sessionStorage.removeItem('lmajhol_admin')
    router.push('/admin/login')
  }

  async function handleDeleteProduct(id: string) {
    if (!confirm('Delete this product?')) return
    try {
      await supabase.from('products').delete().eq('id', id)
      setProducts(products.filter(p => p.id !== id))
    } catch (error) {
      console.error('Error deleting product:', error)
    }
  }

  async function handleUpdateOrderStatus(id: string, status: string) {
    try {
      await supabase.from('orders').update({ status }).eq('id', id)
      setOrders(orders.map(o => o.id === id ? { ...o, status: status as any } : o))
    } catch (error) {
      console.error('Error updating order:', error)
    }
  }

  if (!isAuthenticated) return null

  return (
    <div className="min-h-screen bg-brand-black">
      {/* Header */}
      <header className="bg-brand-dark border-b border-brand-mid sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-accent flex items-center justify-center">
              <span className="text-brand-black font-bold text-sm">L</span>
            </div>
            <span className="font-bold">LMAJHOL Admin</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              target="_blank"
              className="text-sm text-brand-light/50 hover:text-brand-accent flex items-center gap-2"
            >
              <Eye size={16} />
              View Site
            </a>
            <button
              onClick={handleLogout}
              className="text-sm text-brand-light/50 hover:text-red-400 flex items-center gap-2"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Products', value: products.length, icon: Package },
            { label: 'Orders', value: orders.length, icon: ShoppingCart },
            { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, icon: Clock },
            { label: 'Delivered', value: orders.filter(o => o.status === 'delivered').length, icon: CheckCircle },
          ].map((stat) => (
            <div key={stat.label} className="bg-brand-dark border border-brand-mid p-4">
              <stat.icon size={20} className="text-brand-accent mb-2" />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-brand-light/50">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          {[
            { id: 'products', label: 'Products', icon: Package },
            { id: 'orders', label: 'Orders', icon: ShoppingCart },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-brand-accent text-brand-black'
                  : 'bg-brand-dark text-brand-light/60 hover:text-brand-light border border-brand-mid'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-brand-accent" size={32} />
          </div>
        ) : (
          <>
            {activeTab === 'products' && (
              <ProductsTab
                products={products}
                onAdd={() => setShowAddProduct(true)}
                onEdit={setEditingProduct}
                onDelete={handleDeleteProduct}
              />
            )}
            {activeTab === 'orders' && (
              <OrdersTab
                orders={orders}
                onUpdateStatus={handleUpdateOrderStatus}
              />
            )}
          </>
        )}
      </div>

      {/* Add/Edit Product Modal */}
      <ProductModal
        product={editingProduct}
        isOpen={showAddProduct || !!editingProduct}
        onClose={() => {
          setShowAddProduct(false)
          setEditingProduct(null)
        }}
        onSave={() => {
          fetchData()
          setShowAddProduct(false)
          setEditingProduct(null)
        }}
      />
    </div>
  )
}

function ProductsTab({
  products,
  onAdd,
  onEdit,
  onDelete,
}: {
  products: Product[]
  onAdd: () => void
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Products</h2>
        <button
          onClick={onAdd}
          className="bg-brand-accent text-brand-black px-4 py-2 text-sm font-bold flex items-center gap-2 hover:bg-brand-accent-light transition-colors"
        >
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-brand-dark border border-brand-mid">
          <Package size={48} className="mx-auto mb-4 text-brand-light/20" />
          <p className="text-brand-light/50 mb-4">No products yet</p>
          <button
            onClick={onAdd}
            className="bg-brand-accent text-brand-black px-6 py-2 text-sm font-bold"
          >
            Add Your First Product
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-brand-dark border border-brand-mid p-4 flex items-center gap-4"
            >
              {/* Image */}
              <div className={`w-16 h-16 flex-shrink-0 ${
                product.color === 'white' ? 'bg-white' : 'bg-brand-mid'
              } flex items-center justify-center`}>
                {product.image_url ? (
                  <img src={product.image_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon size={20} className="text-brand-light/20" />
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{product.name}</p>
                <p className="text-sm text-brand-light/50">
                  {product.color} • {product.size} • {product.price} MAD
                </p>
              </div>

              {/* Stock */}
              <span className={`px-2 py-1 text-xs font-medium ${
                product.in_stock
                  ? 'bg-green-500/10 text-green-400'
                  : 'bg-red-500/10 text-red-400'
              }`}>
                {product.in_stock ? 'In Stock' : 'Out of Stock'}
              </span>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onEdit(product)}
                  className="p-2 hover:bg-brand-gray transition-colors"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  className="p-2 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function OrdersTab({
  orders,
  onUpdateStatus,
}: {
  orders: Order[]
  onUpdateStatus: (id: string, status: string) => void
}) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-20 bg-brand-dark border border-brand-mid">
        <ShoppingCart size={48} className="mx-auto mb-4 text-brand-light/20" />
        <p className="text-brand-light/50">No orders yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-brand-dark border border-brand-mid p-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="font-semibold">{order.customer_name}</p>
              <p className="text-sm text-brand-light/50">{order.customer_phone}</p>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={order.status}
                onChange={(e) => onUpdateStatus(order.id!, e.target.value)}
                className="bg-brand-gray border border-brand-mid px-3 py-1.5 text-sm"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="delivered">Delivered</option>
              </select>
              <span className={`px-2 py-1 text-xs font-medium ${
                order.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                order.status === 'confirmed' ? 'bg-blue-500/10 text-blue-400' :
                'bg-green-500/10 text-green-400'
              }`}>
                {order.status}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-brand-light/50">Product</p>
              <p>{order.product_name}</p>
            </div>
            <div>
              <p className="text-brand-light/50">Size</p>
              <p>{order.size}</p>
            </div>
            <div>
              <p className="text-brand-light/50">Quantity</p>
              <p>{order.quantity}</p>
            </div>
            <div>
              <p className="text-brand-light/50">Total</p>
              <p className="text-brand-accent font-bold">{order.total_price} MAD</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-brand-mid text-sm">
            <p className="text-brand-light/50">Address</p>
            <p>{order.customer_address}, {order.customer_city}</p>
            {order.notes && (
              <>
                <p className="text-brand-light/50 mt-2">Notes</p>
                <p>{order.notes}</p>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

function ProductModal({
  product,
  isOpen,
  onClose,
  onSave,
}: {
  product: Product | null
  isOpen: boolean
  onClose: () => void
  onSave: () => void
}) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 199,
    color: 'black' as 'black' | 'white',
    size: 'M',
    category: 'oversized-tee',
    in_stock: true,
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imageUrl, setImageUrl] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        color: product.color,
        size: product.size,
        category: product.category,
        in_stock: product.in_stock,
      })
      setImageUrl(product.image_url)
    } else {
      setFormData({
        name: 'Oversized Tee - Noir',
        description: 'Premium heavyweight oversized t-shirt',
        price: 199,
        color: 'black',
        size: 'M',
        category: 'oversized-tee',
        in_stock: true,
      })
      setImageUrl('')
    }
  }, [product])

  async function handleSave() {
    setSaving(true)
    try {
      let finalImageUrl = imageUrl

      // Upload image if selected
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop()
        const fileName = `${Date.now()}.${fileExt}`
        const filePath = `products/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, imageFile, { upsert: true })

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath)

        finalImageUrl = publicUrl
      }

      if (product) {
        // Update existing
        await supabase
          .from('products')
          .update({ ...formData, image_url: finalImageUrl })
          .eq('id', product.id)
      } else {
        // Add new
        await supabase
          .from('products')
          .insert({ ...formData, image_url: finalImageUrl })
      }

      onSave()
    } catch (error) {
      console.error('Error saving product:', error)
      alert('Failed to save product')
    } finally {
      setSaving(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-black/80 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-brand-dark border border-brand-mid w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between p-6 border-b border-brand-mid">
                <h3 className="text-xl font-bold">{product ? 'Edit Product' : 'Add Product'}</h3>
                <button onClick={onClose} className="p-2 hover:bg-brand-gray">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium mb-2">Product Image</label>
                  <div className="flex items-center gap-4">
                    <div className={`w-24 h-24 ${
                      formData.color === 'white' ? 'bg-white' : 'bg-brand-mid'
                    } flex items-center justify-center overflow-hidden`}>
                      {imageFile ? (
                        <img src={URL.createObjectURL(imageFile)} alt="" className="w-full h-full object-cover" />
                      ) : imageUrl ? (
                        <img src={imageUrl} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon size={24} className="text-brand-light/20" />
                      )}
                    </div>
                    <label className="cursor-pointer bg-brand-gray border border-brand-mid px-4 py-2 text-sm hover:border-brand-accent transition-colors">
                      <Upload size={16} className="inline mr-2" />
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Product name"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Product description"
                    rows={3}
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium mb-2">Price (MAD)</label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                  />
                </div>

                {/* Color */}
                <div>
                  <label className="block text-sm font-medium mb-2">Color</label>
                  <div className="flex gap-2">
                    {['black', 'white'].map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setFormData({ ...formData, color: color as any })}
                        className={`flex-1 py-3 text-sm font-medium ${
                          formData.color === color
                            ? 'bg-brand-accent text-brand-black'
                            : 'bg-brand-gray text-brand-light/60 border border-brand-mid'
                        }`}
                      >
                        {color.charAt(0).toUpperCase() + color.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div>
                  <label className="block text-sm font-medium mb-2">Size</label>
                  <div className="flex gap-2">
                    {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setFormData({ ...formData, size })}
                        className={`flex-1 py-3 text-sm font-medium ${
                          formData.size === size
                            ? 'bg-brand-accent text-brand-black'
                            : 'bg-brand-gray text-brand-light/60 border border-brand-mid'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* In Stock */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="in_stock"
                    checked={formData.in_stock}
                    onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
                    className="w-4 h-4 accent-brand-accent"
                  />
                  <label htmlFor="in_stock" className="text-sm">In Stock</label>
                </div>

                {/* Save Button */}
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="w-full bg-brand-accent text-brand-black py-3 text-sm font-bold tracking-[0.15em] uppercase hover:bg-brand-accent-light transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      SAVING...
                    </>
                  ) : (
                    product ? 'UPDATE PRODUCT' : 'ADD PRODUCT'
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
