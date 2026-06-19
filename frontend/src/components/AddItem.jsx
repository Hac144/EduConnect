import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddItem() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [type, setType] = useState("Donate");
  const [description, setDescription] = useState("");

  const addItem = async () => {
    const token = localStorage.getItem("token");

    await fetch("http://127.0.0.1:5000/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({
        name,
        type,
        description,
      }),
    });

    alert("Item Added!");
    navigate("/dashboard");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Add Item</h1>

      <input
        placeholder="Item Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <select onChange={(e) => setType(e.target.value)}>
        <option value="Donate">Donate</option>
        <option value="Sell">Sell</option>
        <option value="Exchange">Exchange</option>
      </select>

      <br /><br />

      <textarea
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={addItem}>Add Item</button>
    </div>
  );
}