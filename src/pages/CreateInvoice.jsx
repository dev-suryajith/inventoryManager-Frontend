import { useState } from "react";
import { productsData, customersData } from "../data/mockData";

function CreateInvoice() {
  const [customerId, setCustomerId] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    setItems([...items, { productId: "", qty: 1 }]);
  };

  const updateItem = (index, key, value) => {
    const copy = [...items];
    copy[index][key] = value;
    setItems(copy);
  };

  const getProduct = (id) =>
    productsData.find((p) => p.id === Number(id));

  const subtotal = items.reduce((sum, item) => {
    const product = getProduct(item.productId);
    return product ? sum + product.price * item.qty : sum;
  }, 0);

  const gst = subtotal * 0.18; // 18% GST
  const total = subtotal + gst;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Create Invoice</h1>

      {/* Customer */}
      <div className="bg-white p-4 rounded shadow">
        <label className="block mb-2 font-medium">Select Customer</label>
        <select
          className="border p-2 w-full"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        >
          <option value="">-- Select --</option>
          {customersData.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Items */}
      <div className="bg-white p-4 rounded shadow space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="font-semibold">Invoice Items</h2>
          <button
            onClick={addItem}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            + Add Item
          </button>
        </div>

        {items.map((item, i) => {
          const product = getProduct(item.productId);
          return (
            <div key={i} className="grid grid-cols-4 gap-2">
              <select
                className="border p-2"
                value={item.productId}
                onChange={(e) =>
                  updateItem(i, "productId", e.target.value)
                }
              >
                <option value="">Product</option>
                {productsData.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <input
                type="number"
                min="1"
                className="border p-2"
                value={item.qty}
                onChange={(e) =>
                  updateItem(i, "qty", Number(e.target.value))
                }
              />

              <div className="border p-2 bg-gray-50">
                ₹{product ? product.price : 0}
              </div>

              <div className="border p-2 bg-gray-50">
                ₹{product ? product.price * item.qty : 0}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="bg-white p-4 rounded shadow w-80 ml-auto space-y-2">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span>GST (18%)</span>
          <span>₹{gst.toFixed(2)}</span>
        </div>
        <hr />
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>

        <button
          className="bg-green-600 text-white w-full py-2 rounded mt-3"
        >
          Save Invoice
        </button>
      </div>
    </div>
  );
}

export default CreateInvoice;
