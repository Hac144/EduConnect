import { useEffect, useState } from "react";

export default function Profile() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://127.0.0.1:5000/api/profile", {
      headers: { Authorization: token },
    })
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  if (!data) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>👤 Profile</h1>

      <h3>Username: {data.username}</h3>

      <h2>Your Items</h2>

      {data.items.map((item, i) => (
        <div key={i} style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
          <h3>{item.name}</h3>
          <p>{item.type}</p>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}