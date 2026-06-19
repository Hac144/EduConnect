import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    await fetch("http://127.0.0.1:5000/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    alert("Registered!");
    nav("/");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Register</h1>

      <input onChange={(e) => setUsername(e.target.value)} placeholder="username" />
      <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder="password" />

      <button onClick={register}>Register</button>
    </div>
  );
}