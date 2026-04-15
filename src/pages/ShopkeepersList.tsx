import { useState } from "react";
import { Plus } from "lucide-react";
import { DataTable } from "../components/ui/DataTable";
import { Drawer } from "../components/ui/Drawer";
import { AddPartnerForm } from "./AddPartnerForm";

export function ShopkeepersList() {
  const [isAddPartnerOpen, setIsAddPartnerOpen] = useState(false);

  return (
    <>
      <div className="space-y-6 animate-fadeIn">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold font-heading">Shopkeepers</h1>
          <button
            onClick={() => setIsAddPartnerOpen(true)}
            className="btn-primary self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Partner
          </button>
        </div>

        <DataTable
          data={[
            { id: "SHP-001", name: "TechFix Central", location: "Downtown", activeRepairs: 5, commissionRate: "15%" },
            { id: "SHP-002", name: "Mobile Heroes", location: "Westside Mall", activeRepairs: 2, commissionRate: "10%" },
            { id: "SHP-003", name: "QuickRepair Hub", location: "MG Road", activeRepairs: 8, commissionRate: "12%" },
          ]}
          columns={[
            { header: "ID", accessorKey: "id" },
            { header: "Name", accessorKey: "name" },
            { header: "Location", accessorKey: "location" },
            { header: "Active Repairs", accessorKey: "activeRepairs" },
            { header: "Commission Rate", accessorKey: "commissionRate" },
          ]}
        />


      </div>
      <AddPartnerForm
        isOpen={isAddPartnerOpen}
        onClose={() => setIsAddPartnerOpen(false)}
      />
    </>
  );
}
