import React, { useState, useEffect } from "react";

export default function AdminDonations() {
  const [location, setLocation] = useState("Lahore");
  const [donations, setDonations] = useState([]);

  // Fetch donations from API based on location
  const fetchDonations = () => {
    fetch(`/backend/api/get_donations.php?location=${location}`)
      .then(res => res.json())
      .then(data => setDonations(data))
      .catch(err => console.error("Error fetching donations:", err));
  };

  useEffect(() => {
    fetchDonations();
  }, [location]);

  // Handle deletion
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this donation?")) return;

    fetch("/backend/api/delete_donation.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert(data.message);
          setDonations(donations.filter(d => d.id !== id));
        } else {
          alert(data.error || "Failed to delete");
        }
      });
  };

  return (
    <section className="dashboard">
      <div className="top">
        <p className="logo">Food <b style={{ color: "#06C167" }}>Donate</b></p>
      </div>

      <div className="activity">
        <div className="location">
          <label htmlFor="location" className="logo">Select Location:</label>
          <select
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="Lahore">Lahore</option>
            {/* Add more locations here */}
          </select>

          <button onClick={fetchDonations}>Get Details</button>
        </div>

        <br />

        {donations.length > 0 ? (
          <div className="table-container">
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Food</th>
                    <th>Category</th>
                    <th>Phone No</th>
                    <th>Date/Time</th>
                    <th>Address</th>
                    <th>Quantity</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((row) => (
                    <tr key={row.id}>
                      <td>{row.name}</td>
                      <td>{row.food}</td>
                      <td>{row.category}</td>
                      <td>{row.phoneno}</td>
                      <td>{row.date}</td>
                      <td>{row.address}</td>
                      <td>{row.quantity}</td>
                      <td>
                        <button onClick={() => handleDelete(row.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <p>No donations found in {location}.</p>
        )}
      </div>
    </section>
  );
}
