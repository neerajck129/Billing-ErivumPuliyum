import { useState } from "react";
import ProductGrid from "./components/ProductGrid";
import BillSummary from "./components/BillSummary";
import CustomerForm from "./components/CustomerForm";
import Header from "./components/Header";
import "./App.css";

export default function App() {
  const [billItems, setBillItems] = useState([]);
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const [activeTab, setActiveTab] = useState("products");

  const addItem = (product) => {
    setBillItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) setBillItems((prev) => prev.filter((i) => i.id !== id));
    else setBillItems((prev) => prev.map((i) => i.id === id ? { ...i, qty } : i));
  };

  const updatePrice = (id, price) => {
    setBillItems((prev) => prev.map((i) => i.id === id ? { ...i, price: parseFloat(price) || 0 } : i));
  };

  const removeItem = (id) => setBillItems((prev) => prev.filter((i) => i.id !== id));

const addCustomItem = (item) => {
  setBillItems((prev) => [
    ...prev,
    {
      id: `custom-${Date.now()}`,
      name: item.name,
      weight: item.weight,      // <-- ADD THIS
      price: item.price,
      qty: item.qty,
      type: "veg",              // optional
      isCustom: true,
    },
  ]);
};

  const clearBill = () => {
    setBillItems([]);
    setCustomer({ name: "", phone: "" });
    setActiveTab("products");
  };

  const total = billItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const itemCount = billItems.reduce((sum, i) => sum + i.qty, 0);

  const productPanel = (
    <ProductGrid billItems={billItems} onAdd={addItem} onAddCustom={addCustomItem} />
  );

  const billPanel = (
    <>
      <CustomerForm customer={customer} setCustomer={setCustomer} />
      <BillSummary
        items={billItems}
        customer={customer}
        onUpdateQty={updateQty}
        onUpdatePrice={updatePrice}
        onRemove={removeItem}
        onClear={clearBill}
        total={total}
      />
    </>
  );

  return (
    <div className="app">
      <Header />

      {/* TAB BAR — always visible on ALL screen sizes */}
      <div className="tab-bar">
        <button
          className={`tab-btn ${activeTab === "products" ? "active" : ""}`}
          onClick={() => setActiveTab("products")}
        >
          🧺 Products
        </button>
        <button
          className={`tab-btn ${activeTab === "bill" ? "active" : ""}`}
          onClick={() => setActiveTab("bill")}
        >
          🧾 Bill
          {itemCount > 0 && <span className="badge">{itemCount}</span>}
        </button>
      </div>

      {/* TABLET: both panels visible side by side, tab highlights active one */}
      <div className="app-tablet-layout">
        <div className={`tablet-left ${activeTab === "products" ? "panel-active" : ""}`}>
          {productPanel}
        </div>
        <div className={`tablet-right ${activeTab === "bill" ? "panel-active" : ""}`}>
          {billPanel}
        </div>
      </div>

      {/* MOBILE: show only the active tab panel */}
      <div className="mobile-only">
        {activeTab === "products" && (
          <div className="tab-content">
            {productPanel}
            {itemCount > 0 && (
              <div className="sticky-bar">
                <span className="sticky-info">
                  {itemCount} item{itemCount > 1 ? "s" : ""} · ₹{total.toFixed(2)}
                </span>
                <button className="sticky-btn" onClick={() => setActiveTab("bill")}>
                  View Bill →
                </button>
              </div>
            )}
          </div>
        )}
        {activeTab === "bill" && (
          <div className="tab-content">{billPanel}</div>
        )}
      </div>
    </div>
  );
}
