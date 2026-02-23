import { CheckCircle, XCircle, Eye, Download, Clock } from 'lucide-react'

const dummyPrescriptions = [
    { id: 'RX-1024', customer: 'Priya Sharma', date: '23 Feb 2025', doctor: 'Dr. Sinha', status: 'Pending', file: 'presc_1.jpg' },
    { id: 'RX-1023', customer: 'Rahul Verma', date: '22 Feb 2025', doctor: 'Dr. Kapoor', status: 'Verified', file: 'presc_2.pdf' },
    { id: 'RX-1022', customer: 'Sneha Kapur', date: '22 Feb 2025', doctor: 'Dr. Reddy', status: 'Rejected', file: 'presc_3.png' },
]

const Prescriptions = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-extrabold text-text-main mb-1">Prescriptions</h1>
                <p className="text-text-muted">Verify and manage customer prescriptions.</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {dummyPrescriptions.map((rx) => (
                    <div key={rx.id} className="bg-white p-6 rounded-2xl border border-border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-primary transition-all">
                        <div className="flex items-center gap-5">
                            <div className="w-16 h-20 bg-primary-pale rounded-xl flex items-center justify-center text-3xl border-2 border-white ring-1 ring-primary/10">
                                📄
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                    <h3 className="font-bold text-lg text-text-main">{rx.id}</h3>
                                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider ${rx.status === 'Verified' ? 'bg-primary-pale text-primary' :
                                            rx.status === 'Rejected' ? 'bg-danger-pale text-danger' :
                                                'bg-warning-pale text-warning'
                                        }`}>
                                        {rx.status}
                                    </span>
                                </div>
                                <p className="text-sm font-semibold text-text-main">Customer: {rx.customer}</p>
                                <div className="flex items-center gap-4 text-xs text-text-muted font-medium">
                                    <span className="flex items-center gap-1"><Clock size={12} /> {rx.date}</span>
                                    <span className="flex items-center gap-1">🩺 {rx.doctor}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 self-end md:self-center">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-bg text-text-secondary font-bold text-sm hover:bg-primary-pale hover:text-primary transition-all">
                                <Eye size={18} />
                                View
                            </button>

                            {rx.status === 'Pending' && (
                                <>
                                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white font-bold text-sm hover:bg-opacity-90 shadow-lg shadow-primary/20 transition-all">
                                        <CheckCircle size={18} />
                                        Verify
                                    </button>
                                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-danger text-danger font-bold text-sm hover:bg-danger-pale transition-all">
                                        <XCircle size={18} />
                                        Reject
                                    </button>
                                </>
                            )}

                            <button className="p-2 text-text-muted hover:text-text-main transition-all">
                                <Download size={20} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Prescriptions
