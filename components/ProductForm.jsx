import React, { useState } from "react";

function ProductForm() {
  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState(null);

  function handlePhotoUpload(e) {
    setPhoto(URL.createObjectURL(e.target.files[0]));
  }

  function handleSave() { /* salvar produto no backend */ }

  return (
    <div>
      <h2>Adicionar Produto</h2>
      <textarea
        placeholder="Bio do produto"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />
      <input
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
      />
      {photo && <img src={photo} width={100} alt="Produto" />}
      <button onClick={handleSave}>Salvar</button>
    </div>
  );
}

export default ProductForm;