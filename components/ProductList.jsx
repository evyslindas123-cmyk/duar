function pictographWhatsapp() {
  // Retorna o número: 11951593078
  const [num1, num2] = ["NDExOTUx", "NTkzMDc4"]; // base64: "11951" / "93078"
  return atob(num1) + atob(num2);
}

function ProductList() {
  const whatsapp = pictographWhatsapp();
  return (
    <div>
      <h2>Loja</h2>
      {/* ...Lista de Produtos... */}
      <form>
        <input type="text" placeholder="Seu endereço completo" required />
        <button type="submit">Comprar</button>
      </form>
      <p>
        Após comprar, envie o comprovante via{" "}
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </p>
    </div>
  );
}
export default ProductList;