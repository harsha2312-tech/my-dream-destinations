import React from "react";
import { useParams, Link } from "react-router-dom";

export default function DestinationDetails() {
  const { id } = useParams();

  const destinations = [
    {
      id: 1,
      name: "Goa",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=60",
      description:
        "Goa is famous for its beautiful beaches, vibrant nightlife, and Portuguese heritage.",
    },
    {
      id: 2,
      name: "Manali",
      image:
        "https://media.istockphoto.com/id/2158819973/photo/aerial-view-of-beas-river-by-the-pine-trees-forest-in-manali-city-of-himachal-pradesh-of-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=BS4HPdoGoy9w8CIewGNBdoB-o8sEGoiebTSB7INiMuE=",
      description:
        "Manali is known for snow-capped mountains, adventure sports, and scenic beauty.",
    },
  ];

  const dest = destinations.find((d) => d.id === Number(id));
  console.log("DEST OBJECT:", dest);

  if (!dest) {
    return (
      <div>
        <h2>Destination not found 😳</h2>
        <Link to="/destinations">← Back to Destinations</Link>
      </div>
    );
  }

  const placeholder = "https://via.placeholder.com/800x450?text=No+Image";

  return (
    <div style={{ padding: 20, maxWidth: 900 }}>
      <h2>{dest.name}</h2>

      <img
        src={dest.image}
        alt={dest.name}
        onError={(e) => {
          console.log("IMAGE LOAD FAILED for", dest.id, dest.image);
          e.currentTarget.src = placeholder;
        }}
        style={{
          display: "block",
          width: "100%",
          maxWidth: 800,
          height: "auto",
          borderRadius: 8,
          border: "2px solid #ddd",
          marginBottom: 14,
        }}
      />

      <p style={{ lineHeight: 1.6 }}>{dest.description}</p>
      <Link to="/destinations">← Back to Destinations</Link>
    </div>
  );
}