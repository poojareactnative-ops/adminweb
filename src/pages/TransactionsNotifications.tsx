import { CreditCard, Send, CheckCircle2 } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";

export function TransactionsNotifications() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      {/* Financials / Transactions */}
      <div>
        <h1 className="text-3xl font-bold font-heading mb-6">Transactions</h1>

        <div className="bg-card p-6 rounded-xl border border-slate-200 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Pending Payouts
            </h3>
            <span className="text-sm font-medium text-slate-500">₹1,250 Total</span>
          </div>

          <div className="mb-2 flex justify-between text-sm">
            <span className="text-slate-600">TechFix Central</span>
            <span className="font-medium">₹850</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5 mb-4">
            <div className="bg-primary h-2.5 rounded-full" style={{ width: '65%' }}></div>
          </div>

          <div className="mb-2 flex justify-between text-sm">
            <span className="text-slate-600">Mobile Heroes</span>
            <span className="font-medium">₹400</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2.5">
            <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '35%' }}></div>
          </div>
        </div>

        <DataTable
          data={[
            { id: "TRX-421", to: "TechFix Central", amount: "₹150", status: "Completed", date: "2023-10-23" },
          ]}
          columns={[
            { header: "Transaction ID", accessorKey: "id" },
            { header: "To", accessorKey: "to" },
            { header: "Amount", accessorKey: "amount" },
            { header: "Status", cell: () => <span className="text-emerald-600 font-medium flex items-center"><CheckCircle2 className="w-4 h-4 mr-1" /> Completed</span> },
            { header: "Date", accessorKey: "date" },
          ]}
        />
      </div>

      <div className="h-px bg-slate-200" />

      {/* Notifications Hub */}
      <div>
        <h1 className="text-3xl font-bold font-heading mb-6">Broadcasts</h1>
        <div className="bg-card p-6 rounded-xl border border-slate-200 shadow-sm max-w-2xl">
          <h3 className="font-semibold text-slate-800 mb-4">Send a Broadcast Message</h3>
          <p className="text-sm text-slate-500 mb-6">Send an immediate push notification or email to selected shopkeepers.</p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Recipients</label>
              <select className="w-full border border-slate-200 rounded-lg p-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary">
                <option>All Active Shopkeepers</option>
                <option>TechFix Central</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
              <textarea
                rows={4}
                className="w-full border border-slate-200 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Alert regarding delays..."
              ></textarea>
            </div>

            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition">
              <Send className="w-4 h-4" />
              Send Broadcast
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
