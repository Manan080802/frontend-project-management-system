import React, { useEffect, useState } from "react";
import axios from "../../api/axios";

const OrderManager = () => {
  const [products, setProducts] = useState([]);
  const [orderItems, setOrderItems] = useState([{ product: "", qty: 1 }]);
  const [subtotal, setSubtotal] = useState(0);
  const [total, setTotal] = useState(0);
  const [orders, setOrders] = useState([]);
  const [editOrderId, setEditOrderId] = useState(null);
  const [paymentDue, setPaymentDue] = useState(""); // NEW

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await axios.get("/products");
      setProducts(res.data);
    };
    fetchProducts();
  }, []);

  // Fetch orders
  const fetchOrders = async () => {
    const res = await axios.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Calculate totals
  useEffect(() => {
    let sub = 0;
    let tot = 0;
    orderItems.forEach((item) => {
      const prod = products.find((p) => p._id === item.product);
      if (prod) {
        const taxPerc = prod?.taxRateId?.percentage || 0;
        const price = prod.price * item.qty;
        sub += price;
        tot += price + (price * taxPerc) / 100;
      }
    });
    setSubtotal(sub);
    setTotal(tot);
  }, [orderItems, products]);

  const updateItem = (index, field, value) => {
    const updated = [...orderItems];
    updated[index][field] = value;
    setOrderItems(updated);
  };

  const addRow = () => {
    setOrderItems([...orderItems, { product: "", qty: 1 }]);
  };

  const saveOrder = async () => {
    try {
      const payload = {
        products: orderItems.map((item) => ({
          product: item.product,
          qty: item.qty,
        })),
      };
      if (paymentDue) {
        payload["paymentDue"] = new Date(paymentDue).toISOString();
      }

      if (editOrderId) {
        await axios.put(`/orders/${editOrderId}`, payload);
        alert("Order updated successfully!");
      } else {
        await axios.post("/orders", payload);
        alert("Order placed successfully!");
      }

      fetchOrders();
      setOrderItems([{ product: "", qty: 1 }]);
      setEditOrderId(null);
      setPaymentDue(""); // reset
    } catch (err) {
      alert(err.response?.data?.error || "Error saving order");
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    await axios.delete(`/orders/${id}`);
    fetchOrders();
  };

  const editOrder = (order) => {
    setEditOrderId(order._id);
    setOrderItems(
      order.products.map((item) => ({
        product: item.product?._id || item.product,
        qty: item.qty,
      }))
    );
    setPaymentDue(order.paymentDue ? order.paymentDue.split("T")[0] : ""); // format for input[type=date]
  };

  return (
    <div>
      <h2>{editOrderId ? "Edit Order" : "Create Order"}</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        {orderItems.map((item, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <select
              value={item.product}
              onChange={(e) => updateItem(index, "product", e.target.value)}
            >
              <option value="">-- Select Product --</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name} (₹{p.price})
                </option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={item.qty}
              onChange={(e) => updateItem(index, "qty", Number(e.target.value))}
              style={{ width: "60px", marginLeft: "10px" }}
            />
          </div>
        ))}

        <button type="button" onClick={addRow}>
          + Add Product
        </button>

        {/* NEW: Payment Due Date Input */}
        <div style={{ marginTop: "20px" }}>
          <label>Payment Due: </label>
          <input
            type="date"
            value={paymentDue}
            onChange={(e) => setPaymentDue(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "20px" }}>
          <p>Subtotal: ₹{subtotal}</p>
          <p>Total (with tax): ₹{total}</p>
        </div>
        <button type="button" onClick={saveOrder}>
          {editOrderId ? "Update Order" : "Place Order"}
        </button>
      </form>

      <hr />

      <h2>Orders List</h2>
      <ul>
        {orders.map((order) => (
          <li key={order._id}>
            <b>Order ID:</b> {order._id} | <b>Subtotal:</b> ₹{order.subtotal} |{" "}
            <b>Total:</b> ₹{order.total} | <b>Payment Due:</b>{" "}
            {order.paymentDue
              ? new Date(order.paymentDue).toLocaleDateString()
              : "N/A"}
            <ul>
              {order.products.map((item, idx) => (
                <li key={idx}>
                  {item.product?.name} × {item.qty}
                </li>
              ))}
            </ul>
            <button onClick={() => editOrder(order)}>Edit</button>{" "}
            <button onClick={() => deleteOrder(order._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrderManager;
