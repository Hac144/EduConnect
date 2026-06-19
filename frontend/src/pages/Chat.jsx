import { useState } from "react";

export default function Chat() {
  const [to, setTo] = useState("");
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  const token = localStorage.getItem("token");

  const send = async () => {
    await fetch("http://127.0.0.1:5000/api/chat/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: JSON.stringify({ to, message: msg })
    });

    setMsg("");
  };

  const load = async () => {
    const res = await fetch(`http://127.0.0.1:5000/api/chat/${to}`, {
      headers: { Authorization: token }
    });

    setChat(await res.json());
  };

  return (
    <div style={{ padding: 20, maxWidth: 400, margin: "auto" }}>
      <h3>Chat</h3>

      <input placeholder="Send to user" onChange={e => setTo(e.target.value)} />
      <input value={msg} onChange={e => setMsg(e.target.value)} />

      <button className="btn" onClick={send}>Send</button>
      <button className="btn" onClick={load}>Load</button>

      <div>
        {chat.map((c, i) => (
          <p key={i}>
            <b>{c.from}:</b> {c.message}
          </p>
        ))}
      </div>
    </div>
  );
}