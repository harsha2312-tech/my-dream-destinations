import React from "react";
import { Link } from "react-router-dom";

export default function Destinations() {
  // Example data (agar tum real props use kar rahi ho to is array ko hata do)
  const destinations = [
    { id: 1, name: "Goa", image: "https://via.placeholder.com/200" },
    { id: 2, name: "Manali", image: "https://via.placeholder.com/200" },
  ];

  return (
    <div>
      {destinations.map((dest) => (
        <div key={dest.id} className="dest-card">
          <img src={dest.image} alt={dest.name} />
          <h3>{dest.name}</h3>

          {/* <-- correct usage: curly braces + backticks (no extra text here) */}
          <Link to={`/destinations/${dest.id}`}>View
           Details</Link>
        </div>
      ))}
    </div>
  );
}