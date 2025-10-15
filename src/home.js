import React from "react";

function Home() {
  return (
    <div className="page home">
      <h1>Welcome to Dream Destinations 🌍</h1>
      <p>Discover the world’s most beautiful places and start your next adventure!</p>
      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        alt="beach"
        style={{ width: "80%", borderRadius: "15px", marginTop: "20px" }}
      />
    </div>
  );
}

export default Home;