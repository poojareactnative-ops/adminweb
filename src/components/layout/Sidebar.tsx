import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Wrench,
  Store,
  CreditCard,
  Bell,
  Settings,
  X,
} from "lucide-react";
import { cn } from "../../lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Repair Orders", href: "/orders", icon: Wrench },
  { name: "Shopkeepers", href: "/shopkeepers", icon: Store },
  { name: "Transactions", href: "/transactions", icon: CreditCard },
  { name: "Notifications", href: "/notifications", icon: Bell },
];

interface SidebarProps {
  onClose?: () => void;
}

export function Sidebar({ onClose }: SidebarProps) {
  return (
    <aside className="w-64 bg-sidebar text-white flex flex-col h-screen sticky top-0">
      {/* Logo + Close */}
      <div className="flex items-center justify-between p-6">
        <h1 className="text-xl font-bold font-heading text-white tracking-tight">
          Precision Atelier
        </h1>
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-1 rounded-lg hover:bg-slate-700 transition-colors"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 mt-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            end={item.href === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200",
                isActive
                  ? "bg-primary text-white font-medium shadow-lg shadow-primary/20"
                  : "text-slate-400 hover:bg-white/8 hover:text-white"
              )
            }
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            <span className="truncate">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Settings */}
      <div className="p-3 border-t border-white/10">
        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            cn(
              "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200",
              isActive
                ? "bg-primary text-white font-medium"
                : "text-slate-400 hover:bg-white/8 hover:text-white"
            )
          }
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          <span>Settings</span>
        </NavLink>
      </div>
    </aside>
  );
}
