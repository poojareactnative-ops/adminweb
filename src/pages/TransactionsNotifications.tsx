import { CreditCard, Send, CheckCircle2 } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";

export function TransactionsNotifications() {
  return (
    <div className="space-y-8 animate-fadeIn">

      {/* Transactions Section */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-heading mb-6">Transactions</h1>

        {/* Payout Progress */}
        <div className="card p-5 sm:p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2 text-sm sm:text-base">
              <CreditCard className="w-5 h-5 text-primary" />
              Pending Payouts
            </h3>
            <span className="text-sm font-semibold text-primary tabular-nums">₹1,250 Total</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-600">TechFix Central</span>
                <span className="font-semibold text-slate-800 tabular-nums">₹850</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: '65%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-600">Mobile Heroes</span>
                <span className="font-semibold text-slate-800 tabular-nums">₹400</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className="bg-emerald-500 h-2 rounded-full transition-all duration-500" style={{ width: '35%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Table */}
        <DataTable
          data={[
            { id: "TRX-421", to: "TechFix Central", amount: "₹150", status: "Completed", date: "2023-10-23" },
            { id: "TRX-422", to: "Mobile Heroes", amount: "₹400", status: "Completed", date: "2023-10-22" },
          ]}
          columns={[
            { header: "Transaction ID", accessorKey: "id" },
            { header: "To", accessorKey: "to" },
            { header: "Amount", accessorKey: "amount" },
            {
              header: "Status",
              cell: () => (
                <span className="inline-flex items-center gap-1.5 text-emerald-600 font-medium text-sm">
                  <CheckCircle2 className="w-4 h-4" /> Completed
                </span>
              ),
            },
            { header: "Date", accessorKey: "date" },
          ]}
        />
      </div>

      <hr className="border-slate-200" />

      {/* Broadcasts Section */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold font-heading mb-6">Broadcasts</h1>

        <div className="card p-5 sm:p-6 max-w-2xl">
          <h3 className="font-semibold text-slate-800 mb-1">Send a Broadcast Message</h3>
          <p className="text-sm text-slate-500 mb-6">
            Send an immediate push notification to selected shopkeepers.
          </p>

          <div className="space-y-4">
            <div>
              <label className="label">Recipients</label>
              <select className="input">
                <option>All Active Shopkeepers</option>
                <option>TechFix Central</option>
                <option>Mobile Heroes</option>
              </select>
            </div>

            <div>
              <label className="label">Message</label>
              <textarea
                rows={4}
                className="input resize-none"
                placeholder="Type your message here..."
              />
            </div>

            <button className="btn-primary">
              <Send className="w-4 h-4" />
              Send Broadcast
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
