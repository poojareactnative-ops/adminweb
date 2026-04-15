import { useState } from "react";
import { ArrowDownToLine, Search, Filter } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { StatusBadge } from "../components/ui/StatusBadge";
import { Drawer } from "../components/ui/Drawer";

type OrderStatus = "Pending" | "In Progress" | "Completed";

const initialMockOrders = [
  {
    id: "ORD-9421", customer: "John Doe", device: "iPhone 13 Pro",
    issue: "Screen Replacement", cost: 150, status: "In Progress" as OrderStatus, date: "2023-10-24",
    description: "Customer dropped phone on concrete. Screen is completely shattered and touch is unresponsive on the top half. Needs full OLED panel replacement.",
    imageUrl: "https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=870&auto=format&fit=crop",
  },
  {
    id: "ORD-9422", customer: "Sarah Smith", device: "Samsung Galaxy S22",
    issue: "Battery Replacement", cost: 80, status: "Pending" as OrderStatus, date: "2023-10-24",
    description: "Device dies at 30% charge. Battery health shows 64%. Needs a new OEM battery installed and calibration.",
    imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cd8d6?q=80&w=870&auto=format&fit=crop",
  },
  {
    id: "ORD-9423", customer: "Mike Johnson", device: "MacBook Air M1",
    issue: "Water Damage", cost: 300, status: "Completed" as OrderStatus, date: "2023-10-23",
    description: "Spilled coffee on keyboard. Needs ultrasonic cleaning, logic board inspection, and possible keyboard replacement.",
    imageUrl: "https://images.unsplash.com/photo-1517430816045-df4b7de01d1d?w=800&auto=format&fit=crop",
  },
];

export function RepairOrders() {
  const [orders, setOrders] = useState(initialMockOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "All">("All");
  const [selectedOrder, setSelectedOrder] = useState<typeof initialMockOrders[0] | null>(null);
  const [editStatus, setEditStatus] = useState<OrderStatus>("Pending");

  const filteredOrders = orders.filter(o => {
    const matchesSearch = o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const adminCommission = selectedOrder ? (selectedOrder.cost * 0.15).toFixed(2) : "0";

  const handleRowClick = (order: typeof initialMockOrders[0]) => {
    setSelectedOrder(order);
    setEditStatus(order.status);
  };

  const handleSaveStatus = () => {
    if (selectedOrder) {
      setOrders(prev => prev.map(o => o.id === selectedOrder.id ? { ...o, status: editStatus } : o));
      setSelectedOrder(null);
    }
  };

  return (
    <>
      <div className="space-y-6 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold font-heading">Repair Orders</h1>
          <button className="btn-outline self-start sm:self-auto" onClick={() => alert("Simulating CSV Export...")}>
            <ArrowDownToLine className="w-4 h-4" />
            Export CSV
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              className="input !pl-10"
              placeholder="Search Order ID or Customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter className="w-4 h-4 text-slate-400 ml-2 hidden sm:block" />
            <select
              className="input !py-2 !h-auto md:w-40"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        <DataTable
          data={filteredOrders}
          onRowClick={handleRowClick}
          columns={[
            { header: "Order ID", accessorKey: "id" },
            { header: "Customer", accessorKey: "customer" },
            { header: "Device", accessorKey: "device" },
            { header: "Issue", accessorKey: "issue" },
            { header: "Cost", cell: (item) => `₹${item.cost}` },
            {
              header: "Status",
              cell: (item) => <StatusBadge status={item.status} />,
            },
            {
              header: "Action",
              cell: (item) => (
                <button
                  onClick={(e) => { e.stopPropagation(); handleRowClick(item); }}
                  className="text-primary hover:text-primary-hover font-medium text-sm transition-colors"
                >
                  Edit Order
                </button>
              ),
            },
          ]}
        />
      </div>
      <Drawer
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Edit Order: ${selectedOrder.id}` : ""}
        footer={
          selectedOrder && (
            <button
              onClick={handleSaveStatus}
              className="btn-primary w-full justify-center py-3"
            >
              Update Status
            </button>
          )
        }
      >
        {selectedOrder && (
          <div className="space-y-5">
            {/* Device Image */}
            <div className="rounded-xl overflow-hidden border border-slate-200">
              <img
                src={selectedOrder.imageUrl}
                alt={`${selectedOrder.device} issue`}
                className="w-full h-48 sm:h-56 object-cover"
              />
            </div>

            {/* Device Information */}
            <div>
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Device Information</h3>
              <div className="space-y-2.5">
                <InfoRow label="Model" value={selectedOrder.device} />
                <InfoRow label="Customer" value={selectedOrder.customer} />
                <InfoRow label="Date" value={selectedOrder.date} />
              </div>
            </div>

            {/* Issue Description */}
            <div>
              <h3 className="text-sm font-semibold text-slate-800 mb-2">Issue Description</h3>
              <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                {selectedOrder.description}
              </p>
            </div>

            <hr className="border-slate-100" />

            {/* Financials */}
            <div>
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Financials</h3>
              <div className="space-y-2.5">
                <InfoRow label="Repair Cost" value={`₹${selectedOrder.cost}`} />
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Commission (15%)</span>
                  <span className="font-semibold text-emerald-600">₹{adminCommission}</span>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Status Update */}
            <div>
              <h3 className="text-sm font-semibold text-slate-800 mb-2">Update Repair Status</h3>
              <select
                className="input"
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as OrderStatus)}
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  );
}
