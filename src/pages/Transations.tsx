import { useState } from "react";
import {
    Wallet, ArrowUpRight, Clock, CalendarDays,
    Search, Download, Filter, CreditCard, Banknote,
    Smartphone, CheckCircle2, AlertCircle, Loader2, X
} from "lucide-react";
import { StatCard } from "../components/ui/StatCard";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Drawer } from "../components/ui/Drawer";

/* ─── Types ─── */
type PaymentStatus = "Pending" | "Completed" | "Cancelled";
type PaymentMethod = "UPI" | "Bank Transfer" | "Cash";

interface Partner {
    id: string;
    name: string;
    mobile: string;
    totalEarnings: number;
    pendingAmount: number;
    lastPaymentDate: string;
    status: PaymentStatus;
}

interface Transaction {
    id: string;
    partner: string;
    amount: number;
    method: PaymentMethod;
    status: PaymentStatus;
    date: string;
    time: string;
}

/* ─── Mock Data ─── */
const initialPartners: Partner[] = [
    { id: "SHP-001", name: "TechFix Central", mobile: "98765 43210", totalEarnings: 12500, pendingAmount: 3200, lastPaymentDate: "2023-10-20", status: "Pending" },
    { id: "SHP-002", name: "Mobile Heroes", mobile: "91234 56789", totalEarnings: 8400, pendingAmount: 0, lastPaymentDate: "2023-10-22", status: "Completed" },
    { id: "SHP-003", name: "QuickRepair Hub", mobile: "99887 76655", totalEarnings: 15800, pendingAmount: 4500, lastPaymentDate: "2023-10-18", status: "Pending" },
    { id: "SHP-004", name: "FixIt Pro Services", mobile: "87654 32100", totalEarnings: 6200, pendingAmount: 1800, lastPaymentDate: "2023-10-15", status: "Pending" },
    { id: "SHP-005", name: "DeviceCare Plus", mobile: "95544 33221", totalEarnings: 9100, pendingAmount: 0, lastPaymentDate: "2023-10-21", status: "Completed" },
];

const initialTransactions: Transaction[] = [
    { id: "TRX-1001", partner: "TechFix Central", amount: 2500, method: "UPI", status: "Completed", date: "2023-10-22", time: "14:30" },
    { id: "TRX-1002", partner: "Mobile Heroes", amount: 1800, method: "Bank Transfer", status: "Completed", date: "2023-10-22", time: "11:15" },
    { id: "TRX-1003", partner: "QuickRepair Hub", amount: 3200, method: "UPI", status: "Cancelled", date: "2023-10-21", time: "16:45" },
    { id: "TRX-1004", partner: "FixIt Pro Services", amount: 900, method: "Cash", status: "Completed", date: "2023-10-20", time: "09:00" },
    { id: "TRX-1005", partner: "DeviceCare Plus", amount: 4100, method: "Bank Transfer", status: "Completed", date: "2023-10-19", time: "13:20" },
];

/* ─── Component ─── */
export function Transactions() {
    const [partners] = useState(initialPartners);
    const [transactions] = useState(initialTransactions);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    // Payment Drawer
    const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
    const [payAmount, setPayAmount] = useState("");
    const [payMethod, setPayMethod] = useState<PaymentMethod>("UPI");
    const [payNote, setPayNote] = useState("");
    const [payLoading, setPayLoading] = useState(false);
    const [payResult, setPayResult] = useState<"success" | "error" | null>(null);
    const [viewingTx, setViewingTx] = useState<Transaction | null>(null);

    const [historySearch, setHistorySearch] = useState("");
    const [historyStatus, setHistoryStatus] = useState("all");
    const totalBalance = partners.reduce((s, p) => s + p.totalEarnings, 0);
    const totalPaid = partners.reduce((s, p) => s + (p.totalEarnings - p.pendingAmount), 0);
    const totalPending = partners.reduce((s, p) => s + p.pendingAmount, 0);
    const todayTx = transactions.filter(t => t.date === "2023-10-22").length;

    // Filtered partners
    const filteredPartners = partners.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.mobile.includes(searchQuery);
        const matchStatus = statusFilter === "all" || p.status === statusFilter;
        return matchSearch && matchStatus;
    });

    // Filtered transactions
    const filteredTransactions = transactions.filter(t => {
        const matchSearch = t.partner.toLowerCase().includes(historySearch.toLowerCase()) ||
            t.id.toLowerCase().includes(historySearch.toLowerCase());
        const matchStatus = historyStatus === "all" || t.status === historyStatus;
        return matchSearch && matchStatus;
    });

    const openPayDrawer = (partner: Partner) => {
        setSelectedPartner(partner);
        setPayAmount(partner.pendingAmount.toString());
        setPayMethod("UPI");
        setPayNote("");
        setPayResult(null);
        setPayLoading(false);
    };

    const handlePayment = () => {
        setPayLoading(true);
        setTimeout(() => {
            setPayLoading(false);
            setPayResult("success");
        }, 2000);
    };

    const closePayDrawer = () => {
        setSelectedPartner(null);
        setPayResult(null);
    };

    const methodIcons: Record<PaymentMethod, React.ReactNode> = {
        UPI: <Smartphone className="w-4 h-4" />,
        "Bank Transfer": <CreditCard className="w-4 h-4" />,
        Cash: <Banknote className="w-4 h-4" />,
    };

    return (
        <>
            <div className="space-y-6 sm:space-y-8 animate-fadeIn">
                <h1 className="text-2xl sm:text-3xl font-bold font-heading">Transactions</h1>

                {/* ─── Summary Cards ─── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                    <StatCard title="Total Balance" value={`₹${totalBalance.toLocaleString("en-IN")}`} icon={Wallet} trend={{ value: 8.2, isPositive: true }} />
                    <StatCard title="Total Paid" value={`₹${totalPaid.toLocaleString("en-IN")}`} icon={ArrowUpRight} trend={{ value: 12.1, isPositive: true }} />
                    <StatCard title="Pending Payouts" value={`₹${totalPending.toLocaleString("en-IN")}`} icon={Clock} trend={{ value: 3.4, isPositive: false }} />
                    <StatCard title="Today's Transactions" value={todayTx} icon={CalendarDays} />
                </div>

                {/* ─── Partner Payment Table ─── */}
                <section>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                        <h2 className="text-lg sm:text-xl font-bold font-heading">Partner Payouts</h2>
                        <div className="flex flex-wrap gap-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search partners..."
                                    className="input pl-9 !py-2 w-48 sm:w-56"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <select
                                className="input !py-2 !w-auto"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="Pending">Pending</option>
                                <option value="Completed">Paid</option>
                            </select>
                            <button className="btn-outline !py-2">
                                <CalendarDays className="w-4 h-4 text-slate-400" />
                                <span className="hidden sm:inline">Oct 1 - Oct 31</span>
                            </button>
                        </div>
                    </div>

                    <div className="card overflow-hidden">
                        {/* Desktop Table */}
                        <div className="hidden sm:block overflow-x-auto max-h-[600px]">
                            <table className="w-full text-left text-sm relative">
                                <thead className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(226,232,240,1)]">
                                    <tr className="border-b border-slate-200">
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Partner</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Mobile</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Earnings</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Last Payment</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredPartners.map((p) => (
                                        <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                                            <td className="px-5 py-3.5 font-medium text-slate-800 whitespace-nowrap">{p.name}</td>
                                            <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap tabular-nums">{p.mobile}</td>
                                            <td className="px-5 py-3.5 text-slate-700 font-semibold tabular-nums">₹{p.totalEarnings.toLocaleString("en-IN")}</td>
                                            <td className="px-5 py-3.5 tabular-nums">
                                                <span className={p.pendingAmount > 0 ? "text-amber-600 font-semibold" : "text-slate-400"}>
                                                    {p.pendingAmount > 0 ? `₹${p.pendingAmount.toLocaleString("en-IN")}` : "—"}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">{p.lastPaymentDate}</td>
                                            <td className="px-5 py-3.5">
                                                <StatusBadge status={p.status} />
                                            </td>
                                            <td className="px-5 py-3.5">
                                                {p.pendingAmount > 0 ? (
                                                    <button
                                                        onClick={() => openPayDrawer(p)}
                                                        className="text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                                                    >
                                                        Pay Now
                                                    </button>
                                                ) : (
                                                    <span className="text-xs text-slate-400">Cleared</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredPartners.length === 0 && (
                                        <tr>
                                            <td colSpan={7} className="px-5 py-12 text-center text-slate-400 text-sm">
                                                No partners found matching your search.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile Cards */}
                        <div className="sm:hidden divide-y divide-slate-100">
                            {filteredPartners.length === 0 && (
                                <div className="px-4 py-12 text-center text-slate-400 text-sm">No partners found.</div>
                            )}
                            {filteredPartners.map((p) => (
                                <div key={p.id} className="p-4 space-y-3">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <p className="font-medium text-slate-800">{p.name}</p>
                                            <p className="text-xs text-slate-500 tabular-nums">{p.mobile}</p>
                                        </div>
                                        <StatusBadge status={p.status} />
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                            <span className="text-xs text-slate-400">Earnings</span>
                                            <p className="font-semibold text-slate-700 tabular-nums">₹{p.totalEarnings.toLocaleString("en-IN")}</p>
                                        </div>
                                        <div>
                                            <span className="text-xs text-slate-400">Pending</span>
                                            <p className={`font-semibold tabular-nums ${p.pendingAmount > 0 ? "text-amber-600" : "text-slate-400"}`}>
                                                {p.pendingAmount > 0 ? `₹${p.pendingAmount.toLocaleString("en-IN")}` : "—"}
                                            </p>
                                        </div>
                                    </div>
                                    {p.pendingAmount > 0 && (
                                        <button
                                            onClick={() => openPayDrawer(p)}
                                            className="btn-primary w-full justify-center py-2.5"
                                        >
                                            Pay Now
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ─── Transaction History ─── */}
                <section>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                        <h2 className="text-lg sm:text-xl font-bold font-heading">Transaction History</h2>
                        <div className="flex flex-wrap gap-2">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="text"
                                    className="input !pl-10 !py-2 !h-auto w-48 sm:w-64"
                                    placeholder="Search history..."
                                    value={historySearch}
                                    onChange={(e) => setHistorySearch(e.target.value)}
                                />
                            </div>
                            <select
                                className="input !py-2 !w-auto"
                                value={historyStatus}
                                onChange={(e) => setHistoryStatus(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="Completed">Completed</option>
                                <option value="Cancelled">Failed</option>
                            </select>
                            <button className="btn-outline !py-2">
                                <Download className="w-4 h-4" />
                                <span className="hidden sm:inline">Export CSV</span>
                            </button>
                        </div>
                    </div>

                    <div className="card overflow-hidden">
                        {/* Desktop */}
                        <div className="hidden sm:block overflow-x-auto max-h-[500px]">
                            <table className="w-full text-left text-sm relative">
                                <thead className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(226,232,240,1)]">
                                    <tr className="border-b border-slate-200">
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Txn ID</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Partner</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Method</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                        <th className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date & Time</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {filteredTransactions.map((t) => (
                                        <tr
                                            key={t.id}
                                            className="hover:bg-slate-50/60 transition-colors cursor-pointer group"
                                            onClick={() => setViewingTx(t)}
                                        >
                                            <td className="px-5 py-3.5 text-slate-500 font-mono text-xs group-hover:text-primary transition-colors">{t.id}</td>
                                            <td className="px-5 py-3.5 font-medium text-slate-800">{t.partner}</td>
                                            <td className="px-5 py-3.5 font-semibold text-slate-700 tabular-nums">₹{t.amount.toLocaleString("en-IN")}</td>
                                            <td className="px-5 py-3.5">
                                                <span className="inline-flex items-center gap-1.5 text-slate-600 text-xs text-nowrap">
                                                    {methodIcons[t.method]}
                                                    {t.method}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3.5">
                                                <StatusBadge status={t.status} />
                                            </td>
                                            <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">
                                                <div className="text-xs font-medium">{t.date}</div>
                                                <div className="text-[10px] text-slate-400">{t.time}</div>
                                            </td>
                                        </tr>
                                    ))}
                                    {filteredTransactions.length === 0 && (
                                        <tr>
                                            <td colSpan={6} className="px-5 py-12 text-center text-slate-400 text-sm italic">
                                                No matching transactions found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile */}
                        <div className="sm:hidden divide-y divide-slate-100">
                            {filteredTransactions.length === 0 && (
                                <div className="px-4 py-12 text-center text-slate-400 text-sm">No transactions found.</div>
                            )}
                            {filteredTransactions.map((t) => (
                                <div key={t.id} className="p-4 space-y-2">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <p className="font-medium text-slate-800">{t.partner}</p>
                                            <p className="text-xs text-slate-400 font-mono">{t.id}</p>
                                        </div>
                                        <StatusBadge status={t.status} />
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-semibold text-slate-800 tabular-nums">₹{t.amount.toLocaleString("en-IN")}</span>
                                        <span className="inline-flex items-center gap-1 text-slate-500 text-xs">
                                            {methodIcons[t.method]} {t.method}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400 tabular-nums">{t.date} • {t.time}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
            {/* ─── Payment Drawer ─── */}
            <Drawer
                isOpen={!!selectedPartner}
                onClose={closePayDrawer}
                title={payResult ? "" : `Pay ${selectedPartner?.name || ""}`}

            >
                {selectedPartner && payResult === null && !payLoading && (
                    <div className="space-y-6">
                        {/* Partner Details */}
                        <div className="card p-4 space-y-2.5">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Partner</span>
                                <span className="font-medium text-slate-800">{selectedPartner.name}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Mobile</span>
                                <span className="font-medium text-slate-800 tabular-nums">{selectedPartner.mobile}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Total Earnings</span>
                                <span className="font-medium text-slate-800 tabular-nums">₹{selectedPartner.totalEarnings.toLocaleString("en-IN")}</span>
                            </div>
                            <hr className="border-slate-100" />
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Pending Amount</span>
                                <span className="font-bold text-amber-600 tabular-nums">₹{selectedPartner.pendingAmount.toLocaleString("en-IN")}</span>
                            </div>
                        </div>

                        {/* Payment Amount */}
                        <div>
                            <label className="label">Payment Amount</label>
                            <div className="flex items-stretch border border-border rounded-lg overflow-hidden
                focus-within:ring-2 focus-within:ring-primary/40 focus-within:border-primary transition-all">
                                <span className="px-3 flex items-center text-slate-500 text-sm font-semibold bg-slate-50 border-r border-border">₹</span>
                                <input
                                    type="text"
                                    className="flex-1 px-3 py-2.5 text-sm outline-none bg-white tabular-nums"
                                    value={payAmount}
                                    onChange={(e) => setPayAmount(e.target.value.replace(/[^0-9]/g, ""))}
                                    inputMode="numeric"
                                />
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div>
                            <label className="label">Payment Method</label>
                            <div className="grid grid-cols-3 gap-2">
                                {(["UPI", "Bank Transfer", "Cash"] as PaymentMethod[]).map((m) => (
                                    <button
                                        key={m}
                                        onClick={() => setPayMethod(m)}
                                        className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-xs font-medium transition-all
                      ${payMethod === m
                                                ? "border-primary bg-primary/5 text-primary"
                                                : "border-slate-200 text-slate-500 hover:border-slate-300"}`}
                                    >
                                        {methodIcons[m]}
                                        <span className="leading-tight text-center">{m}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Note */}
                        <div>
                            <label className="label">Note (optional)</label>
                            <textarea
                                className="input resize-none h-20"
                                placeholder="Add a note..."
                                value={payNote}
                                onChange={(e) => setPayNote(e.target.value)}
                            />
                        </div>
                    </div>
                )}

                {/* Loading State */}
                {payLoading && (
                    <div className="flex flex-col items-center justify-center py-24 gap-4">
                        <Loader2 className="w-10 h-10 text-primary animate-spin" />
                        <p className="text-sm text-slate-500">Processing payment...</p>
                    </div>
                )}

                {/* Success State */}
                {payResult === "success" && (
                    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                        </div>
                        <h3 className="text-xl font-bold font-heading text-slate-800">Payment Successful!</h3>
                        <p className="text-sm text-slate-500 max-w-xs">
                            ₹{Number(payAmount).toLocaleString("en-IN")} has been sent to {selectedPartner?.name} via {payMethod}.
                        </p>
                    </div>
                )}

                {/* Error State */}
                {payResult === "error" && (
                    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                            <AlertCircle className="w-8 h-8 text-red-600" />
                        </div>
                        <h3 className="text-xl font-bold font-heading text-slate-800">Payment Failed</h3>
                        <p className="text-sm text-slate-500 max-w-xs">
                            Something went wrong. Please try again.
                        </p>
                    </div>
                )}

                {
                    selectedPartner && (
                        <div className="w-full">
                            {payResult === null && !payLoading && (
                                <button
                                    onClick={handlePayment}
                                    className="btn-primary w-full justify-center py-3 text-base"
                                    disabled={!payAmount || Number(payAmount) <= 0}
                                >
                                    Confirm Payment — ₹{Number(payAmount || 0).toLocaleString("en-IN")}
                                </button>
                            )}
                            {payResult === "success" && (
                                <button onClick={closePayDrawer} className="btn-primary w-full justify-center py-3">
                                    Done
                                </button>
                            )}
                            {payResult === "error" && (
                                <div className="flex gap-3">
                                    <button onClick={closePayDrawer} className="btn-outline flex-1">Cancel</button>
                                    <button onClick={() => { setPayResult(null); setPayLoading(false); }} className="btn-primary flex-1">Retry</button>
                                </div>
                            )}
                        </div>
                    )
                }
            </Drawer>
            {/* ─── Transaction Detail Drawer ─── */}
            <Drawer
                isOpen={!!viewingTx}
                onClose={() => setViewingTx(null)}
                title="Transaction Details"
            >
                {viewingTx && (
                    <div className="space-y-6">
                        <div className="flex flex-col items-center py-4 gap-2">
                            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-primary mb-2">
                                {methodIcons[viewingTx.method]}
                            </div>
                            <p className="text-3xl font-bold font-heading text-slate-800 tabular-nums">₹{viewingTx.amount.toLocaleString("en-IN")}</p>
                            <div className="flex items-center gap-2">
                                <StatusBadge status={viewingTx.status} />
                                <span className="text-xs text-slate-400">{viewingTx.date} • {viewingTx.time}</span>
                            </div>
                        </div>

                        <div className="card p-4 space-y-3">
                            <DetailItem label="Transaction ID" value={viewingTx.id} />
                            <DetailItem label="Partner" value={viewingTx.partner} />
                            <DetailItem label="Payment Method" value={viewingTx.method} />
                            <DetailItem label="Status" value={viewingTx.status} />
                        </div>

                        <div className="card p-4">
                            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Payment Note</h4>
                            <p className="text-sm text-slate-600 italic bg-slate-50 p-3 rounded-lg border border-slate-100 min-h-[60px]">
                                {"No note provided for this transaction."}
                            </p>
                        </div>

                        <button onClick={() => setViewingTx(null)} className="btn-outline w-full py-3">
                            Close Details
                        </button>
                    </div>
                )}
            </Drawer>
        </>
    );
}

function DetailItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">{label}</span>
            <span className="font-medium text-slate-800">{value}</span>
        </div>
    );
}