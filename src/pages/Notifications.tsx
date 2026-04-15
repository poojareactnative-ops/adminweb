import { useState } from "react";
import { Send, Bell, CheckCircle2, AlertTriangle, Info } from "lucide-react";

const mockNotifications = [
  { id: 1, title: "Payment Processed", message: "₹2,500 paid to TechFix Central via UPI", time: "2 hours ago", type: "success" as const, read: false },
  { id: 2, title: "New Repair Order", message: "ORD-9425: iPhone 14 screen replacement assigned to QuickRepair Hub", time: "4 hours ago", type: "info" as const, read: false },
  { id: 3, title: "Payment Failed", message: "₹3,200 payment to QuickRepair Hub failed. Retry required.", time: "1 day ago", type: "warning" as const, read: true },
  { id: 4, title: "Partner Verified", message: "Mobile Heroes document verification completed successfully", time: "2 days ago", type: "success" as const, read: true },
];

const typeConfig = {
  success: { icon: CheckCircle2, bg: "bg-emerald-50", iconColor: "text-emerald-500", dot: "bg-emerald-400" },
  warning: { icon: AlertTriangle, bg: "bg-amber-50", iconColor: "text-amber-500", dot: "bg-amber-400" },
  info: { icon: Info, bg: "bg-blue-50", iconColor: "text-blue-500", dot: "bg-blue-400" },
};

export function Notifications() {
  const [notifications] = useState(mockNotifications);

  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn">
      <h1 className="text-2xl sm:text-3xl font-bold font-heading">Notifications</h1>

      {/* Notification List */}
      <div className="card divide-y divide-slate-100">
        {notifications.map((n) => {
          const config = typeConfig[n.type];
          const Icon = config.icon;

          return (
            <div key={n.id} className={`flex gap-3 sm:gap-4 p-4 sm:p-5 transition-colors ${!n.read ? "bg-primary/[0.02]" : ""}`}>
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${config.iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-800">{n.title}</p>
                  {!n.read && <span className={`w-2 h-2 rounded-full ${config.dot} flex-shrink-0 mt-1.5`} />}
                </div>
                <p className="text-sm text-slate-500 mt-0.5 leading-relaxed">{n.message}</p>
                <p className="text-xs text-slate-400 mt-1.5">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Broadcast Section */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold font-heading mb-4">Send Broadcast</h2>
        <div className="card p-5 sm:p-6 max-w-2xl">
          <p className="text-sm text-slate-500 mb-5">
            Send a push notification to selected shopkeepers.
          </p>

          <div className="space-y-4">
            <div>
              <label className="label">Recipients</label>
              <select className="input">
                <option>All Active Shopkeepers</option>
                <option>TechFix Central</option>
                <option>Mobile Heroes</option>
                <option>QuickRepair Hub</option>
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
