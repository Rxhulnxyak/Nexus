import { useState } from 'react'
import { Plus, Search, Filter, Edit2, Trash2, LayoutGrid, List } from 'lucide-react'

const initialProducts = [
    { id: 1, name: 'Paracetamol 500mg', category: 'Medicine', price: '₹32', stock: 120, status: 'Active', rx: false, brand: 'MedLife' },
    { id: 2, name: 'Amoxicillin 250mg', category: 'Medicine', price: '₹95', stock: 45, status: 'Active', rx: true, brand: 'SafePharm' },
    { id: 3, name: 'Metformin 500mg', category: 'Medicine', price: '₹89', stock: 80, status: 'Active', rx: true, brand: 'Glucophage' },
    { id: 4, name: 'BP Monitor Wrist', category: 'Devices', price: '₹1,299', stock: 12, status: 'Low Stock', rx: false, brand: 'Omron' },
    { id: 5, name: 'Vitamin C 1000mg', category: 'Wellness', price: '₹450', stock: 200, status: 'Active', rx: false, brand: 'HealthVit' },
]

const Products = () => {
    const [view, setView] = useState('list')

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-text-main mb-1">Catalog</h1>
                    <p className="text-text-muted">Manage your inventory and medications.</p>
                </div>
                <button className="btn-primary">
                    <Plus size={20} />
                    Add New Product
                </button>
            </div>

            {/* Filters & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-border shadow-sm">
                <div className="flex items-center gap-3 bg-bg px-4 py-2.5 rounded-xl w-full md:w-80 border border-border focus-within:border-primary transition-all">
                    <Search size={18} className="text-text-muted" />
                    <input type="text" placeholder="Search products..." className="bg-transparent border-none outline-none text-sm w-full" />
                </div>

                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-text-secondary font-semibold hover:bg-bg transition-all">
                        <Filter size={18} />
                        Filter
                    </button>

                    <div className="flex bg-bg p-1 rounded-xl border border-border">
                        <button
                            onClick={() => setView('list')}
                            className={`p-2 rounded-lg transition-all ${view === 'list' ? 'bg-white shadow-sm text-primary' : 'text-text-muted'}`}
                        >
                            <List size={18} />
                        </button>
                        <button
                            onClick={() => setView('grid')}
                            className={`p-2 rounded-lg transition-all ${view === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-text-muted'}`}
                        >
                            <LayoutGrid size={18} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Product List */}
            <div className="bg-white rounded-2xl border border-border premium-shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-bg text-text-muted text-xs font-bold uppercase tracking-wider">
                                <th className="px-6 py-4">Product</th>
                                <th className="px-6 py-4">Brand</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Stock</th>
                                <th className="px-6 py-4">Rx</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {initialProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-bg/50 transition-all group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-primary-pale flex items-center justify-center text-xl">
                                                💊
                                            </div>
                                            <span className="text-sm font-bold text-text-main">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-text-secondary">{product.brand}</td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs font-bold text-secondary-light bg-secondary-pale px-3 py-1 rounded-full">{product.category}</span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-text-main">{product.price}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${product.stock < 20 ? 'bg-accent' : 'bg-primary'}`}></div>
                                            <span className="text-sm font-semibold text-text-main">{product.stock} Units</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {product.rx ? (
                                            <span className="text-[10px] font-extrabold bg-accent-pale text-accent px-2 py-0.5 rounded border border-accent/20">Rx ONLY</span>
                                        ) : (
                                            <span className="text-[10px] font-extrabold bg-primary-pale text-primary px-2 py-0.5 rounded border border-primary/20">OTC</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs font-bold py-1 px-3 rounded-full ${product.status === 'Active' ? 'text-primary bg-primary-pale' : 'text-accent bg-accent-pale'
                                            }`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                                            <button className="p-2 hover:bg-bg rounded-lg text-text-secondary hover:text-primary transition-all">
                                                <Edit2 size={16} />
                                            </button>
                                            <button className="p-2 hover:bg-danger-pale rounded-lg text-text-secondary hover:text-danger transition-all">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Products
