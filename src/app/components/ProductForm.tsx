'use client'

import { useRef, useState } from 'react'
import { addProduct } from '../actions'
import { PlusCircle } from 'lucide-react'

export function ProductForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function action(formData: FormData) {
    setLoading(true)
    setError(null)
    const res = await addProduct(formData)
    setLoading(false)
    if (res?.error) {
      setError(res.error)
    } else {
      formRef.current?.reset()
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm mb-8">
      <h2 className="text-lg font-semibold mb-4 text-slate-800 dark:text-white">Add New Product</h2>
      <form ref={formRef} action={action} className="space-y-4">
        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Name *</label>
            <input 
              required 
              type="text" 
              id="name" 
              name="name" 
              placeholder="e.g. Mechanical Keyboard"
              className="w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border outline-none transition-colors" 
            />
          </div>
          <div>
            <label htmlFor="sku" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">SKU</label>
            <input 
              type="text" 
              id="sku" 
              name="sku" 
              placeholder="e.g. ELEC-001"
              className="w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border outline-none transition-colors" 
            />
          </div>
          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Quantity *</label>
            <input 
              required 
              type="number" 
              id="quantity" 
              name="quantity" 
              defaultValue="0"
              min="0"
              className="w-full rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3 border outline-none transition-colors" 
            />
          </div>
        </div>
        <div className="flex justify-end pt-2">
          <button 
            type="submit" 
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
          >
            <PlusCircle className="w-5 h-5" />
            {loading ? 'Adding...' : 'Add Product'}
          </button>
        </div>
      </form>
    </div>
  )
}