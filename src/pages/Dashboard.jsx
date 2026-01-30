import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, } from "recharts";
import { dashboardStats, salesData } from "../data/mockData";

function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Page Title */}
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total Products" value={dashboardStats.totalProducts} />
        <StatCard title="Today's Sales" value={`₹${dashboardStats.todaySales}`} />
        <StatCard title="Monthly Revenue" value={`₹${dashboardStats.monthlyRevenue}`} />
        <StatCard title="Low Stock Items" value={dashboardStats.lowStock} danger />
      </div>

      {/* Chart */}
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-4">Weekly Sales</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="sales" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

/* Small helper INSIDE same file (still minimal) */
function StatCard({ title, value, danger }) {
  return (
    <div
      className={`p-4 rounded shadow bg-white ${danger ? "border-l-4 border-red-500" : ""
        }`}
    >
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-xl font-bold">{value}</h3>
    </div>
  );
}

export default Dashboard;
