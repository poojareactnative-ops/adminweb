import { Wrench, CircleDollarSign, CheckCircle, Clock } from "lucide-react";
import { StatCard } from "../components/ui/StatCard";
import { DataTable } from "../components/ui/DataTable";
import { StatusBadge } from "../components/ui/StatusBadge";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";

const repairData = [
  { name: "Mon", repairs: 12 },
  { name: "Tue", repairs: 19 },
  { name: "Wed", repairs: 15 },
  { name: "Thu", repairs: 22 },
  { name: "Fri", repairs: 28 },
  { name: "Sat", repairs: 35 },
  { name: "Sun", repairs: 18 },
];

const revenueData = [
  { name: "Week 1", revenue: 4000 },
  { name: "Week 2", revenue: 3000 },
  { name: "Week 3", revenue: 5000 },
  { name: "Week 4", revenue: 6500 },
];

const mockRecentOrders = [
  { id: "ORD-9421", customer: "John Doe", device: "iPhone 13 Pro", status: "In Progress" as const, date: "2023-10-24" },
  { id: "ORD-9422", customer: "Sarah Smith", device: "Samsung Galaxy S22", status: "Pending" as const, date: "2023-10-24" },
  { id: "ORD-9423", customer: "Mike Johnson", device: "MacBook Air M1", status: "Completed" as const, date: "2023-10-23" },
  { id: "ORD-9424", customer: "Emily Davis", device: "iPad Pro 11\"", status: "Completed" as const, date: "2023-10-22" },
];

export function Dashboard() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-fadeIn">
      <h1 className="text-2xl sm:text-3xl font-bold font-heading">Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard title="Total Revenue" value="₹24,500" icon={CircleDollarSign} trend={{ value: 12.5, isPositive: true }} />
        <StatCard title="Active Repairs" value="45" icon={Wrench} trend={{ value: 4.1, isPositive: true }} />
        <StatCard title="Pending Orders" value="12" icon={Clock} trend={{ value: 2.3, isPositive: false }} />
        <StatCard title="Completed" value="128" icon={CheckCircle} trend={{ value: 18.2, isPositive: true }} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div className="card p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-bold font-heading mb-5">Repairs Over Time</h2>
          <div className="h-[240px] sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={repairData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} width={30} />
                <Tooltip
                  cursor={{ stroke: '#2F80ED', strokeWidth: 1, strokeDasharray: '4' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.1)', fontSize: 13 }}
                />
                <Line type="monotone" dataKey="repairs" stroke="#2F80ED" strokeWidth={2.5} dot={{ r: 3, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-bold font-heading mb-5">Revenue Overview</h2>
          <div className="h-[240px] sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} width={40} />
                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgb(0 0 0 / 0.1)', fontSize: 13 }}
                />
                <Bar dataKey="revenue" fill="#2F80ED" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Repairs */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold font-heading mb-3 sm:mb-4">Recent Repairs</h2>
        <DataTable
          data={mockRecentOrders}
          columns={[
            { header: "Order ID", accessorKey: "id" },
            { header: "Customer", accessorKey: "customer" },
            { header: "Device", accessorKey: "device" },
            { header: "Date", accessorKey: "date" },
            {
              header: "Status",
              cell: (item) => <StatusBadge status={item.status} />,
            },
          ]}
        />
      </div>
    </div>
  );
}
