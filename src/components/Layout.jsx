import { Outlet, NavLink } from "react-router-dom";

function Layout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-60 bg-white shadow-md">
        <h2 className="text-xl font-bold p-4">Inventory</h2>
        <nav className="flex flex-col gap-2 px-4">
          <NavLink to="/" className="hover:text-blue-600">Dashboard</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/customers">Customers</NavLink>
          <NavLink to="/invoice/new">Create Invoice</NavLink>
          <NavLink to="/invoices">Invoices</NavLink>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;
