import { useState } from "react";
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
  const [selectedOrder, setSelectedOrder] = useState<typeof initialMockOrders[0] | null>(null);
  const [editStatus, setEditStatus] = useState<OrderStatus>("Pending");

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
        <h1 className="text-2xl sm:text-3xl font-bold font-heading">Repair Orders</h1>

        <DataTable
          data={orders}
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
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Device Image */}
            <div className="rounded-xl overflow-hidden border border-slate-200">
              <img
                src={selectedOrder.imageUrl}
                alt={`${selectedOrder.device} issue`}
                className="w-full h-48 sm:h-56 object-cover"
              />
            </div>

            {/* Device Info */}
            <div>
              <h3 className="label !mb-2 !text-slate-800 !font-semibold">Device Information</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Model</span>
                  <span className="font-medium text-slate-800">{selectedOrder.device}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Customer</span>
                  <span className="font-medium text-slate-800">{selectedOrder.customer}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Date</span>
                  <span className="font-medium text-slate-800">{selectedOrder.date}</span>
                </div>
              </div>
            </div>

            {/* Issue Description */}
            <div>
              <h3 className="label !mb-2 !text-slate-800 !font-semibold">Issue Description</h3>
              <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                {selectedOrder.description}
              </p>
            </div>

            <hr className="border-slate-100" />

            {/* Financials */}
            <div>
              <h3 className="label !mb-2 !text-slate-800 !font-semibold">Financials</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Repair Cost</span>
                  <span className="font-semibold text-slate-800">₹{selectedOrder.cost}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Commission (15%)</span>
                  <span className="font-semibold text-emerald-600">₹{adminCommission}</span>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Status Update */}
            <div>
              <h3 className="label !mb-2 !text-slate-800 !font-semibold">Update Repair Status</h3>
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

            <button onClick={handleSaveStatus} className="btn-primary w-full justify-center py-3">
              Update Status
            </button>
          </div>
        )}
      </Drawer>
    </>
  );
}
