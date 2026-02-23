import {
    Users,
    Package,
    ShoppingCart,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Clock
} from 'lucide-react'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts'

const stats = [
    { label: 'Total Sales', value: '₹12,48,500', icon: <TrendingUp className="text-primary" />, trend: '+12.5%', isUp: true },
    { label: 'Total Orders', value: '1,284', icon: <ShoppingCart className="text-secondary" />, trend: '+8.2%', isUp: true },
    { label: 'Total Customers', value: '8,432', icon: <Users className="text-purple" />, trend: '+5.4', isUp: true },
    { label: 'Pending Rx', value: '14', icon: <Clock className="text-accent" />, trend: '-2.1%', isUp: false },
]

const chartData = [
    { name: 'Mon', sales: 4000, orders: 240 },
    { name: 'Tue', sales: 3000, orders: 198 },
    { name: 'Wed', sales: 2000, orders: 300 },
    { name: 'Thu', sales: 2780, orders: 208 },
    { name: 'Fri', sales: 1890, orders: 480 },
    { name: 'Sat', sales: 2390, orders: 380 },
    { name: 'Sun', sales: 3490, orders: 430 },
]

const recentOrders = [
    { id: '#8821', customer: 'Priya Sharma', amount: '₹1,477', status: 'Delivering', items: 4 },
    { id: '#8820', customer: 'Rahul Verma', amount: '₹890', status: 'Packed', items: 2 },
    { id: '#8819', customer: 'Amit Singh', amount: '₹2,100', status: 'Delivered', items: 5 },
    { id: '#8818', customer: 'Sneha Kapur', amount: '₹450', status: 'Pending Rx', items: 1 },
]

const Dashboard = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-extrabold text-text-main mb-2">Dashboard</h1>
                <p className="text-text-muted">Welcome back! Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl premium-shadow border border-border group hover:border-primary transition-all">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-bg rounded-xl group-hover:bg-primary-pale transition-all">
                                {stat.icon}
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.isUp ? 'bg-primary-pale text-primary' : 'bg-accent-pale text-accent'
                                }`}>
                                {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                {stat.trend}
                            </div>
                        </div>
                        <div>
                            <p className="text-text-muted text-sm font-semibold mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-extrabold text-text-main">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-2xl border border-border premium-shadow">
                    <h3 className="text-lg font-bold text-text-main mb-6 px-2">Sales Analytics</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1A7A4A" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#1A7A4A" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6F2ED" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8FAD9E', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8FAD9E', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#1A7A4A" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-border premium-shadow">
                    <h3 className="text-lg font-bold text-text-main mb-6 px-2">Orders Volume</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E6F2ED" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#8FAD9E', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8FAD9E', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: '#F5FAF7' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="orders" fill="#0D5C87" radius={[6, 6, 0, 0]} barSize={24} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Recent Orders Activity */}
            <div className="bg-white rounded-2xl border border-border premium-shadow overflow-hidden">
                <div className="p-6 border-b border-border flex justify-between items-center bg-white/50">
                    <h3 className="text-lg font-bold text-text-main">Recent Orders</h3>
                    <button className="text-primary font-bold text-sm hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-bg text-text-muted text-xs font-bold uppercase tracking-wider">
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Total Amount</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Items</th>
                                <th className="px-6 py-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-bg/50 transition-all">
                                    <td className="px-6 py-4 font-bold text-text-main">{order.id}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary-pale flex items-center justify-center text-primary text-xs font-bold ring-2 ring-white">
                                                {order.customer[0]}
                                            </div>
                                            <span className="text-sm font-semibold text-text-main">{order.customer}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-bold text-primary">{order.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${order.status === 'Delivered' ? 'bg-primary-pale text-primary' :
                                                order.status === 'Pending Rx' ? 'bg-accent-pale text-accent' :
                                                    'bg-secondary-pale text-secondary'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-text-secondary">{order.items} Items</td>
                                    <td className="px-6 py-4">
                                        <button className="text-xs font-bold bg-white border border-border px-3 py-1.5 rounded-lg hover:border-primary hover:text-primary transition-all">Details</button>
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

export default Dashboard
