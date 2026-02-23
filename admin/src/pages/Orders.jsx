import {
    Package,
    MapPin,
    User,
    ChevronRight,
    MoreVertical,
    Clock,
    CheckCircle,
    Truck
} from 'lucide-react'

const orders = [
    { id: '#8821', customer: 'Priya Sharma', date: 'Today, 1:45 PM', amount: '₹1,477', status: 'In Delivery', method: 'UPI' },
    { id: '#8820', customer: 'Rahul Verma', date: 'Today, 11:30 AM', amount: '₹890', status: 'Packed', method: 'COD' },
    { id: '#8819', customer: 'Amit Singh', date: 'Yesterday, 6:15 PM', amount: '₹2,100', status: 'Delivered', method: 'Card' },
    { id: '#8818', customer: 'Sneha Kapur', date: 'Yesterday, 4:00 PM', amount: '₹450', status: 'Cancelled', method: 'UPI' },
]

const Orders = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-extrabold text-text-main mb-1">Orders</h1>
                    <p className="text-text-muted">Monitor and track pharmacy sales.</p>
                </div>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {['All Orders', 'Pending', 'Packed', 'Delivering', 'Delivered', 'Cancelled'].map((tab, i) => (
                    <button
                        key={tab}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${i === 0 ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-text-secondary border border-border hover:bg-bg'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-4">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white p-5 rounded-2xl border border-border shadow-sm hover:border-primary transition-all group">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className={`p-4 rounded-xl flex items-center justify-center ${order.status === 'Delivered' ? 'bg-primary-pale text-primary' :
                                        order.status === 'Cancelled' ? 'bg-danger-pale text-danger' :
                                            'bg-secondary-pale text-secondary'
                                    }`}>
                                    <Package size={24} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg text-text-main">{order.id}</h3>
                                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded cursor-pointer ${order.status === 'Delivered' ? 'bg-primary-pale text-primary' :
                                                order.status === 'Cancelled' ? 'bg-danger-pale text-danger' :
                                                    'bg-secondary-pale text-secondary'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-text-secondary font-medium">
                                        <span className="flex items-center gap-1"><User size={14} /> {order.customer}</span>
                                        <span className="flex items-center gap-1"><Clock size={14} /> {order.date}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between md:justify-end gap-10 flex-1 pl-16 md:pl-0">
                                <div className="text-right">
                                    <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-1">Total</p>
                                    <p className="text-lg font-bold text-primary">{order.amount}</p>
                                </div>

                                <div className="text-right">
                                    <p className="text-xs text-text-muted font-bold uppercase tracking-wider mb-1">Payment</p>
                                    <p className="text-sm font-bold text-text-main">{order.method}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button className="p-2.5 rounded-xl border border-border text-text-secondary hover:bg-bg transition-all">
                                        <MoreVertical size={20} />
                                    </button>
                                    <button className="p-2.5 rounded-xl bg-primary text-white hover:bg-opacity-90 shadow-lg shadow-primary/20 transition-all flex items-center gap-2">
                                        <span className="text-sm font-bold">Manage</span>
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Orders
