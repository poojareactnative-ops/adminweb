import { useState } from "react";
import { DataTable } from "../components/ui/DataTable";
import { Drawer } from "../components/ui/Drawer";
import { AddPartnerForm } from "./AddPartnerForm";

export function ShopkeepersList() {
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold font-heading">Shopkeepers</h1>
        <button
          onClick={() => setIsAddPartnerOpen(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition"
        >
          Add Partner
        </button>
      </div>

      <DataTable
        data={[
          { id: "SHP-001", name: "TechFix Central", location: "Downtown", activeRepairs: 5, commissionRate: "15%" },
          { id: "SHP-002", name: "Mobile Heroes", location: "Westside Mall", activeRepairs: 2, commissionRate: "10%" },
        ]}
        columns={[
          { header: "ID", accessorKey: "id" },
          { header: "Name", accessorKey: "name" },
          { header: "Location", accessorKey: "location" },
          { header: "Active Repairs", accessorKey: "activeRepairs" },
          { header: "Commission Rate", accessorKey: "commissionRate" },
        ]}
      />

      <Drawer
        isOpen={isAddPartnerOpen}
        onClose={() => setIsAddPartnerOpen(false)}
        title="Add New Partner"
      >
        <AddPartnerForm onClose={() => setIsAddPartnerOpen(false)} />
      </Drawer>
    </div>
  );
}
