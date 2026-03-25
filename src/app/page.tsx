import { PrismaClient } from '@prisma/client'
import { ProductTable } from './components/ProductTable'
import { ProductForm } from './components/ProductForm'
import { Package } from 'lucide-react'

const prisma = new PrismaClient()

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  })

  // Calculate summaries
  const totalItems = products.reduce((sum, p) => sum + p.quantity, 0)
  const lowStock = products.filter(p => p.quantity > 0 && p.quantity <= 5).length
  const outOfStock = products.filter(p => p.quantity === 0).length

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 p-4 sm:p-8 font-sans transition-colors duration-200">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-500/20">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Nexory Inventory</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Manage your products efficiently</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Items</p>
              <p className="text-xl font-bold text-blue-600 dark:text-blue-400">{totalItems}</p>
            </div>
            <div className="bg-white dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">Low / Out</p>
              <p className="text-xl font-bold">
                <span className="text-yellow-600 dark:text-yellow-500">{lowStock}</span>
                <span className="text-slate-300 dark:text-slate-600 mx-1">/</span>
                <span className="text-red-600 dark:text-red-500">{outOfStock}</span>
              </p>
            </div>
          </div>
        </header>

        <ProductForm />
        
        <ProductTable initialProducts={products} />
      </div>
    </main>
  )
}