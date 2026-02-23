import { Outlet, NavLink, Link } from 'react-router-dom'
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    FileText,
    Settings,
    LogOut,
    Bell,
    Search,
    User
} from 'lucide-react'
import { motion } from 'framer-motion'

const Layout = () => {
    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Package size={20} />, label: 'Products', path: '/products' },
        { icon: <ShoppingCart size={20} />, label: 'Orders', path: '/orders' },
        { icon: <FileText size={20} />, label: 'Prescriptions', path: '/prescriptions' },
        { icon: <Settings size={20} />, label: 'Django Panel', path: 'http://localhost:8000/admin/', external: true },
    ]

    return (
        <div className="flex min-h-screen bg-bg">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-border p-6 flex flex-col fixed h-full z-20">
                <div className="flex items-center gap-3 mb-10">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white text-xl">
                        💊
                    </div>
                    <span className="font-bricolage text-2xl font-extrabold text-text-main">
                        Med<span className="text-primary">Aura</span>
                    </span>
                </div>

                <nav className="flex-1 space-y-2">
                    {menuItems.map((item) => (
                        item.external ? (
                            <a
                                key={item.path}
                                href={item.path}
                                target="_blank"
                                rel="noreferrer"
                                className="nav-item"
                            >
                                {item.icon}
                                <span className="font-semibold">{item.label}</span>
                            </a>
                        ) : (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `nav-item ${isActive ? 'nav-item-active' : ''}`
                                }
                            >
                                {item.icon}
                                <span className="font-semibold">{item.label}</span>
                            </NavLink>
                        )
                    ))}
                </nav>

                <div className="pt-6 border-t border-border mt-auto space-y-2">
                    <button className="nav-item w-full">
                        <Settings size={20} />
                        <span className="font-semibold">Settings</span>
                    </button>
                    <button className="nav-item w-full text-danger hover:bg-danger-pale hover:text-danger">
                        <LogOut size={20} />
                        <span className="font-semibold">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-72">
                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-border px-8 flex items-center justify-between sticky top-0 z-10">
                    <div className="flex items-center gap-4 bg-bg px-4 py-2 rounded-xl w-96 border border-border focus-within:border-primary transition-all">
                        <Search size={18} className="text-text-muted" />
                        <input
                            type="text"
                            placeholder="Search anything..."
                            className="bg-transparent border-none outline-none text-sm w-full text-text-main placeholder:text-text-muted"
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-text-secondary hover:bg-bg rounded-full transition-all">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-white"></span>
                        </button>

                        <div className="flex items-center gap-3 pl-6 border-l border-border">
                            <div className="text-right">
                                <p className="text-sm font-bold text-text-main">Admin User</p>
                                <p className="text-xs text-text-muted">Pharmacist-in-charge</p>
                            </div>
                            <div className="w-10 h-10 bg-primary-pale rounded-xl flex items-center justify-center text-primary font-bold">
                                AD
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Outlet />
                    </motion.div>
                </div>
            </main>
        </div>
    )
}

export default Layout
