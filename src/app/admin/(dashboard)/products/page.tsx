'use client'

import { useState, useEffect } from 'react'
import { Package, PlusCircle, Trash2, Tag, Utensils, LayoutGrid, CheckCircle2, X } from 'lucide-react'
import { toast } from 'react-hot-toast'

type Category = {
  id: string
  name: string
  type: string
}

type Product = {
  id: string
  categoryId: string
  category: Category
  name: string
  description: string | null
  price: number
  imageUrl: string | null
  isActive: boolean
}

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState<'RESTAURANT' | 'BUTCHER'>('RESTAURANT')
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  
  // Modal states
  const [isProductModalOpen, setIsProductModalOpen] = useState(false)
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false)
  
  const [productForm, setProductForm] = useState({
    categoryId: '',
    name: '',
    description: '',
    price: '',
    imageUrl: ''
  })
  
  const [categoryForm, setCategoryForm] = useState({
    name: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        fetch('/api/admin/products'),
        fetch('/api/admin/categories')
      ])
      
      const prods = await prodRes.json()
      const cats = await catRes.json()
      
      setProducts(prods)
      setCategories(cats)
    } catch (err) {
      toast.error('Veriler yüklenirken hata oluştu')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const res = await fetch('/api/admin/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: categoryForm.name,
          type: activeTab
        })
      })
      
      const data = await res.json()
      
      if (!res.ok) throw new Error(data.error || 'Kategori eklenemedi')
      
      toast.success('Kategori başarıyla eklendi!')
      setCategoryForm({ name: '' })
      setIsCategoryModalOpen(false)
      fetchData()
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const res = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...productForm,
          price: parseFloat(productForm.price)
        })
      })
      
      const data = await res.json()
      
      if (!res.ok) throw new Error(data.error || 'Ürün eklenemedi')
      
      toast.success('Ürün başarıyla eklendi!')
      setProductForm({ categoryId: '', name: '', description: '', price: '', imageUrl: '' })
      setIsProductModalOpen(false)
      fetchData()
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentCategories = categories.filter(c => c.type === activeTab)
  const currentProducts = products.filter(p => p.category?.type === activeTab)

  return (
    <div className="space-y-10 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-[var(--text-primary)] tracking-tight">Ürünlerimiz</h1>
          <p className="text-[var(--text-secondary)] mt-3 text-lg">Müşterilerinizin sitede gördüğü menü ve kasap ürünlerini buradan yönetin.</p>
        </div>
        
        {/* Tabs */}
        <div className="flex bg-[var(--bg-color)] p-2 rounded-2xl border border-[var(--border-color)] shadow-inner w-full md:w-auto">
          <button
            onClick={() => setActiveTab('RESTAURANT')}
            className={`flex-1 md:w-40 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${
              activeTab === 'RESTAURANT' 
                ? 'bg-[var(--brand-primary)] text-white shadow-lg' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
            }`}
          >
            <Utensils size={18} />
            Restorant
          </button>
          <button
            onClick={() => setActiveTab('BUTCHER')}
            className={`flex-1 md:w-40 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${
              activeTab === 'BUTCHER' 
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
            }`}
          >
            <Tag size={18} />
            Kasap
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 items-center mb-8">
        <button
          onClick={() => setIsCategoryModalOpen(true)}
          className="btn bg-[var(--bg-surface)] border border-[var(--border-color)] hover:border-[var(--brand-primary)] text-[var(--text-primary)] font-bold py-3 px-6 rounded-2xl flex items-center gap-2 shadow-sm transition-all hover:shadow-md"
        >
          <LayoutGrid size={20} className="text-[var(--brand-primary)]" />
          {activeTab === 'RESTAURANT' ? 'Yeni Restorant Kategorisi' : 'Yeni Kasap Kategorisi'}
        </button>
        
        <button
          onClick={() => {
            if (currentCategories.length === 0) {
              toast.error('Önce bir kategori oluşturmalısınız!')
              return
            }
            setProductForm(prev => ({ ...prev, categoryId: currentCategories[0].id }))
            setIsProductModalOpen(true)
          }}
          className={`btn text-white font-bold py-3 px-6 rounded-2xl flex items-center gap-2 shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 ${
            activeTab === 'RESTAURANT' ? 'bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)]' : 'bg-red-500 hover:bg-red-600'
          }`}
        >
          <PlusCircle size={20} />
          Yeni Ürün Ekle
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-20">
          <div className={`w-12 h-12 border-4 border-t-transparent rounded-full animate-spin ${activeTab === 'RESTAURANT' ? 'border-[var(--brand-primary)]' : 'border-red-500'}`}></div>
        </div>
      ) : currentCategories.length === 0 ? (
        <div className="glass-panel p-16 text-center text-[var(--text-secondary)] rounded-[32px] border-dashed border-2">
          <LayoutGrid size={64} className="mx-auto mb-6 opacity-50" />
          <h2 className="text-2xl font-black text-[var(--text-primary)] mb-2">Henüz Kategori Yok</h2>
          <p className="text-lg">Ürün eklemeden önce en az bir {activeTab === 'RESTAURANT' ? 'Restorant' : 'Kasap'} kategorisi oluşturmalısınız.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {currentCategories.map(category => {
            const categoryProducts = currentProducts.filter(p => p.categoryId === category.id)
            
            return (
              <div key={category.id} className="space-y-6">
                <div className="flex items-center gap-3 border-b-2 border-[var(--border-color)] pb-3">
                  <h2 className="text-2xl font-black text-[var(--text-primary)]">{category.name}</h2>
                  <span className="bg-[var(--bg-color)] px-3 py-1 rounded-lg text-sm font-bold text-[var(--text-secondary)] border border-[var(--border-color)]">
                    {categoryProducts.length} Ürün
                  </span>
                </div>
                
                {categoryProducts.length === 0 ? (
                  <div className="p-8 bg-[var(--bg-surface)] rounded-2xl text-center text-[var(--text-secondary)] border border-[var(--border-color)]">
                    Bu kategoride henüz ürün bulunmuyor.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categoryProducts.map(product => (
                      <div key={product.id} className="glass-panel rounded-[24px] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col border border-[var(--border-color)]/50">
                        {product.imageUrl ? (
                          <div className="h-48 w-full bg-gray-200 relative">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                          </div>
                        ) : (
                          <div className={`h-40 w-full flex items-center justify-center ${activeTab === 'RESTAURANT' ? 'bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]' : 'bg-red-500/10 text-red-500'}`}>
                            <Package size={48} className="opacity-50" />
                          </div>
                        )}
                        
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex justify-between items-start mb-3 gap-3">
                            <h3 className="font-black text-lg text-[var(--text-primary)] line-clamp-2 leading-tight">{product.name}</h3>
                          </div>
                          
                          <p className="text-sm text-[var(--text-secondary)] font-medium line-clamp-2 mb-4 flex-1">
                            {product.description || 'Açıklama yok'}
                          </p>
                          
                          <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between mt-auto">
                            <span className="font-black text-xl text-[var(--text-primary)]">
                              ₺{product.price.toFixed(2)}
                            </span>
                            {product.isActive && (
                              <span className="flex items-center gap-1 text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-md">
                                <CheckCircle2 size={14} /> Aktif
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Category Modal */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-[32px] overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-[var(--border-color)] flex justify-between items-center bg-[var(--bg-surface)]">
              <h2 className="text-xl font-black text-[var(--text-primary)]">Yeni Kategori Ekle</h2>
              <button onClick={() => setIsCategoryModalOpen(false)} className="text-[var(--text-secondary)] hover:text-red-500 p-2 rounded-full hover:bg-red-500/10 transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateCategory} className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Kategori Adı</label>
                <input
                  type="text"
                  value={categoryForm.name}
                  onChange={e => setCategoryForm({...categoryForm, name: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border-2 border-[var(--border-color)] rounded-2xl px-5 py-3 text-[var(--text-primary)] focus:ring-4 focus:ring-[var(--brand-primary)]/20 focus:border-[var(--brand-primary)] outline-none transition-all font-semibold"
                  placeholder="Örn: Burgerler, Et Reyonu..."
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[var(--text-primary)] text-[var(--bg-color)] font-black rounded-2xl px-5 py-4 hover:opacity-90 transition-opacity disabled:opacity-50 text-lg shadow-xl"
              >
                {isSubmitting ? 'Kaydediliyor...' : 'Kategoriyi Kaydet'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="glass-panel w-full max-w-lg rounded-[32px] overflow-hidden shadow-2xl my-8">
            <div className="p-6 border-b border-[var(--border-color)] flex justify-between items-center bg-[var(--bg-surface)] sticky top-0 z-10">
              <h2 className="text-xl font-black text-[var(--text-primary)]">Yeni Ürün Ekle</h2>
              <button onClick={() => setIsProductModalOpen(false)} className="text-[var(--text-secondary)] hover:text-red-500 p-2 rounded-full hover:bg-red-500/10 transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateProduct} className="p-8 space-y-5">
              <div>
                <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Kategori</label>
                <select
                  value={productForm.categoryId}
                  onChange={e => setProductForm({...productForm, categoryId: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border-2 border-[var(--border-color)] rounded-2xl px-5 py-3 text-[var(--text-primary)] focus:ring-4 focus:ring-[var(--brand-primary)]/20 focus:border-[var(--brand-primary)] outline-none transition-all font-semibold appearance-none"
                  required
                >
                  {currentCategories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Ürün Adı</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={e => setProductForm({...productForm, name: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border-2 border-[var(--border-color)] rounded-2xl px-5 py-3 text-[var(--text-primary)] focus:ring-4 focus:ring-[var(--brand-primary)]/20 focus:border-[var(--brand-primary)] outline-none transition-all font-semibold"
                  placeholder="Örn: Kasap Köfte"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Açıklama</label>
                <textarea
                  value={productForm.description}
                  onChange={e => setProductForm({...productForm, description: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border-2 border-[var(--border-color)] rounded-2xl px-5 py-3 text-[var(--text-primary)] focus:ring-4 focus:ring-[var(--brand-primary)]/20 focus:border-[var(--brand-primary)] outline-none transition-all resize-none h-28 font-medium"
                  placeholder="Ürün içeriği, malzemeler vb."
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-[var(--text-secondary)] mb-2">Fiyat (₺)</label>
                <input
                  type="number"
                  step="0.01"
                  value={productForm.price}
                  onChange={e => setProductForm({...productForm, price: e.target.value})}
                  className="w-full bg-[var(--bg-color)] border-2 border-[var(--border-color)] rounded-2xl px-5 py-3 text-[var(--text-primary)] focus:ring-4 focus:ring-[var(--brand-primary)]/20 focus:border-[var(--brand-primary)] outline-none transition-all font-black text-lg"
                  placeholder="0.00"
                  required
                />
              </div>
              
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full font-black rounded-2xl px-5 py-4 hover:opacity-90 transition-opacity disabled:opacity-50 text-lg shadow-xl text-white ${
                    activeTab === 'RESTAURANT' ? 'bg-[var(--brand-primary)]' : 'bg-red-500'
                  }`}
                >
                  {isSubmitting ? 'Ekleniyor...' : 'Ürünü Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
