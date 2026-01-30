import { useState } from "react";
import { addProductAPI, deleteProductAPI, getAllProductsAPI, updateProductAPI } from "../services/allAPI";
import { useEffect } from "react";

function Products() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [refresh, setRefresh] = useState(true)
  const [form, setForm] = useState({
    item: "",
    sku: "",
    price: "",
    stock: ""
  });

  const isLowStock = (p) => p.stock <= 20;

  const handleAddProduct = async () => {
    const res = await addProductAPI(form)
    setForm({ item: "", sku: "", price: "", stock: "" });
    setRefresh(true)
    setShowModal(false);
  };

  const handleUpdateProduct = async () => {
    const res = await updateProductAPI(form)
    setForm({ item: "", sku: "", price: "", stock: "" })
    setShowEditModal(false)
    setRefresh(true)
  }
  const handleDeleteProduct = async (_id) => {
    const res = await deleteProductAPI({ id: _id })
    setRefresh(true)
  }
  const getAllProducts = async () => {
    const res = await getAllProductsAPI()
    console.log(res.data.allProducts)
    setProducts(res.data.allProducts)
  }
  useEffect(() => {
    getAllProducts()
    setRefresh(false)
  }, [refresh])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Products</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Product
        </button>
      </div>

      {/* Table */}
      <div className="bg-white shadow rounded overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.length ?
              products?.map((p) => (
                <tr key={p._id} className="border-t">
                  <td className="p-3">{p.item}</td>
                  <td className="p-3 text-center">{p.sku}</td>
                  <td className="p-3 text-center">₹{p.price}</td>
                  <td className="p-3 text-center">{p.stock}</td>
                  <td className="p-3 text-center">
                    {isLowStock(p) ? (
                      <span className="text-red-600 font-semibold">Low Stock</span>
                    ) : (
                      <span className="text-green-600">In Stock</span>
                    )}
                  </td>
                  <td className="p-3 text-center flex justify-center">
                    <div className="flex justify-between gap-2 items-center w-1/4">
                      <button onClick={() => (setForm(p), setShowEditModal(true))} className="bg-blue-500 w-20 py-2 rounded text-white" type="button">Edit</button>
                      <button onClick={() => handleDeleteProduct(p._id)} className="bg-red-500 w-20 py-2 rounded text-white" type="button">Delete</button>
                    </div>
                  </td>
                </tr>
              ))
              : <tr>
                <td colSpan={6} className="p-3 text-center text-lg text-gray-500">
                  No Products Available At The Moment
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96 space-y-4">
            <h2 className="text-lg font-bold">Add Product</h2>

            {["item", "sku", "price", "stock"].map((field) => (
              <input
                key={field}
                placeholder={field}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="border p-2 w-full"
              />
            ))}

            <div className="flex justify-end gap-2">
              <button onClick={() => setShowModal(false)} className="px-4 py-2">
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* edit product */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96 space-y-4">
            <h2 className="text-lg font-bold">Add Product</h2>

            {["item", "sku", "price", "stock"].map((field) => (
              <input
                key={field}
                placeholder={field}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="border p-2 w-full"
              />
            ))}

            <div className="flex justify-end gap-2">
              <button onClick={() => setShowEditModal(false)} className="px-4 py-2">
                Cancel
              </button>
              <button
                onClick={handleUpdateProduct}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
