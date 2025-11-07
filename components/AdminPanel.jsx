import React, { useState } from "react";
import ProductForm from "./ProductForm";
import PaymentOptions from "./PaymentOptions";
import PurchaseHistory from "./PurchaseHistory";

function AdminPanel() {
  const [section, setSection] = useState("products");

  return (
    <div className="admin-panel">
      <div className="admin-nav">
        <button onClick={() => setSection("products")}>Produtos</button>
        <button onClick={() => setSection("payments")}>Formas de Pagamento</button>
        <button onClick={() => setSection("history")}>Histórico de Compras</button>
      </div>
      {section === "products" && <ProductForm />}
      {section === "payments" && <PaymentOptions />}
      {section === "history" && <PurchaseHistory />}
    </div>
  );
}
export default AdminPanel;