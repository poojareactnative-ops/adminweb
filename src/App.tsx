import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { RepairOrders } from "./pages/RepairOrders";
import { ShopkeepersList } from "./pages/ShopkeepersList";
import { TransactionsNotifications } from "./pages/TransactionsNotifications";
import { Transactions } from "./pages/Transactions";

const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "orders", element: <RepairOrders /> },
      { path: "orders/:orderId", element: <RepairOrders /> },
      { path: "shopkeepers", element: <ShopkeepersList /> },
      { path: "transactions", element: <Transactions  /> },
      { path: "notifications", element: <TransactionsNotifications /> },
      {
        path: "settings",
        element: (
          <div className="animate-fadeIn">
            <h1 className="text-2xl sm:text-3xl font-heading font-bold">Settings</h1>
            <p className="text-slate-500 mt-2 text-sm">Settings page coming soon.</p>
          </div>
        ),
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
