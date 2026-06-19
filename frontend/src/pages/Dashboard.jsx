import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [items, setItems] = useState([]);

  const load = () => {
    fetch("http://127.0.0.1:5000/api/items")
      .then(res => res.json())
      .then(setItems);
  };

  useEffect(() => {
    load();
  }, []);

  // DELETE BY ID (IMPORTANT)
  const deleteItem = async (id) => {
    const token = localStorage.getItem("token");

    await fetch(`http://127.0.0.1:5000/api/items/${id}`, {
      method: "DELETE",
      headers: { Authorization: token }
    });

    load();
  };

  return (
    <div>

      <div className="nav">
        <h2>Marketplace</h2>
        <Link to="/add"><button className="btn">Post</button></Link>
      </div>

      <div className="grid">

        {items.map((i) => (
          <div className="card" key={i._id}>
            <h3>{i.name}</h3>
            <p>{i.type}</p>
            <p>{i.description}</p>

            <p style={{ fontSize: 12, opacity: 0.6 }}>
              Posted by {i.user}
            </p>

            {/* DELETE BUTTON */}
            <button
              className="btn"
              style={{ background: "red", marginTop: 10 }}
              onClick={() => deleteItem(i._id)}
            >
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}