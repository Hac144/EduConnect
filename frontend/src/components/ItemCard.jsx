function ItemCard({ item }) {
  return (
    <div style={{
      border: "1px solid gray",
      padding: "10px",
      margin: "10px"
    }}>
      <h3>{item.name}</h3>
      <p>{item.type}</p>
    </div>
  );
}

export default ItemCard;