import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddItem() {
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [type, setType] = useState("Donate");
  const [desc, setDesc] = useState("");

  const post = async () => {
    const token = localStorage.getItem("token");

    await fetch("http://127.0.0.1:5000/api/items", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: JSON.stringify({ name, type, description: desc })
    });

    nav("/dashboard");
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Create Post</h2>

      <input placeholder="Item name" onChange={e => setName(e.target.value)} />

      <select onChange={e => setType(e.target.value)}>
        <option>Donate</option>
        <option>Sell</option>
        <option>Exchange</option>
      </select>

      <textarea placeholder="Description" onChange={e => setDesc(e.target.value)} />

      <button className="btn" onClick={post} style={{ width: "100%" }}>
        Publish
      </button>
    </div>
  );
}