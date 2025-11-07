import React, { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import ProductList from "./components/ProductList";
import styles from "./styles.css";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  function handleLogin(password) {
    if (password === "hevelyn12%") setIsAdmin(true);
    else alert("Senha incorreta.");
  }

  return (
    <div className="main-app">
      <header className="site-header">
        <h1 className="gradient-title">Elegant Ecommerce</h1>
      </header>
      {isAdmin ? <AdminPanel /> : (
        <div className="login-panel">
          <h2>Painel Administrativo</h2>
          <input type="password" placeholder="Senha" id="adminPassword"/>
          <button onClick={() => handleLogin(document.getElementById('adminPassword').value)}>Entrar</button>
        </div>
      )}
      {!isAdmin && <ProductList />}
    </div>
  );
}

export default App;