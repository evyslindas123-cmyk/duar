import React, { useState } from "react";

function PaymentOptions() {
  const [payments, setPayments] = useState([
    { name: "PIX", qr: "/pix-qr.png" },
    { name: "Cartão", qr: "/cartao-qr.png" },
    { name: "Transferência", qr: "/transfer-qr.png" },
  ]);

  function updatePayment(index, newData) {
    const updated = [...payments];
    updated[index] = newData;
    setPayments(updated);
  }
  // Foto + nome do método editável
  return (
    <div>
      <h2>Formas de Pagamento</h2>
      {payments.map((method, i) => (
        <div key={i} className="payment-method">
          <input 
            type="text" 
            value={method.name} 
            onChange={e => updatePayment(i, { ...method, name: e.target.value })}
          />
          <input 
            type="file"
            accept="image/*"
            onChange={e => updatePayment(i, { ...method, qr: URL.createObjectURL(e.target.files[0]) })}
          />
          {method.qr && <img src={method.qr} width={100} alt="QR" />}
        </div>
      ))}
    </div>
  );
}
export default PaymentOptions;