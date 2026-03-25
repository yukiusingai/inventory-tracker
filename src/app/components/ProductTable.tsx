'use client'

import { useState } from 'react'
import { Product } from '@prisma/client'
import { updateQuantity, deleteProduct } from '../actions'
import { Search, Save, X, Edit2, Trash2, PackageSearch } from 'lucide-react'

export function ProductTable({ initialProducts }: { initialProducts: Product[] }) {
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editQty, setEditQty] = useState<number>(0)
  const [loadingAction, setLoadingAction] = useState<string | null>(null)

  const filtered = initialProducts.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    (p.sku && p.sku.toLowerCase().includes(search.toLowerCase()))
  )

  async function handleSaveQty(id: string) {
    setLoadingAction(`save-${id}`)
    await updateQuantity(id, editQty)
    setEditingId(null)
    setLoadingAction(null)
  }

  async function handleDelete(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      setLoadingAction(`delete-${id}`)
      await deleteProduct(id)
      setLoadingAction(null)
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden flex flex-col">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white">Current Inventory</h2>
        <div className="relative w-full sm:w-auto">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search name or SKU..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full sm:w-72 pl-9 pr-4 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          />
        </div>
      </div>
      
      {filtered.length === 0 ? (
        <div className="p-16 text-center flex flex-col items-center justify-center text-slate-500 dark:text-slate-400">
          <PackageSearch className="w-12 h-12 mb-4 text-slate-300 dark:text-slate-600" />
          <p className="text-lg font-medium">No products found</p>
          <p className="text-sm mt-1">Try adjusting your search query or add a new product above.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700 text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 uppercase text-xs font-semibold">
              <tr>
                <th className="px-6 py-3.5">Product Name</th>
                <th className="px-6 py-3.5">SKU</th>
                <th className="px-6 py-3.5 text-right">Quantity</th>
                <th className="px-6 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-slate-800">
              {filtered.map(product => (
                <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{product.name}</td>
                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{product.sku || '-'}</td>
                  <td className="px-6 py-4 text-right">
                    {editingId === product.id ? (
                      <input 
                        type="number" 
                        min="0"
                        value={editQty}
                        onChange={(e) => setEditQty(parseInt(e.target.value) || 0)}
                        className="w-24 text-right border border-slate-300 dark:border-slate-600 rounded-md p-1.5 bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    ) : (
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${product.quantity <= 5 ? (product.quantity === 0 ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300') : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                        {product.quantity}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right whitespace-nowrap">
                    {editingId === product.id ? (
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          disabled={loadingAction === `save-${product.id}`}
                          onClick={() => handleSaveQty(product.id)}
                          className="p-1.5 rounded-md text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-900/30 disabled:opacity-50 transition-colors"
                          title="Save"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => setEditingId(null)}
                          className="p-1.5 rounded-md text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700 transition-colors"
                          title="Cancel"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => {
                            setEditingId(product.id)
                            setEditQty(product.quantity)
                          }}
                          className="p-1.5 rounded-md text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30 transition-colors"
                          title="Edit Quantity"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          disabled={loadingAction === `delete-${product.id}`}
                          onClick={() => handleDelete(product.id)}
                          className="p-1.5 rounded-md text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30 transition-colors disabled:opacity-50"
                          title="Delete Product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}