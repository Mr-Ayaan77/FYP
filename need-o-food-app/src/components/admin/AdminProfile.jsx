import React, { useEffect, useState } from "react";

function AdminProfile() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetch("http://localhost/backend/api/admin_profile.php", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setDonations(data.assignedDonations);
        } else {
          console.error(data.error);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Your Assigned Donations</h1>
      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Food</th>
            <th>Category</th>
            <th>Phone No</th>
            <th>Date/Time</th>
            <th>Address</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {donations.length > 0 ? (
            donations.map((d, i) => (
              <tr key={i}>
                <td>{d.name}</td>
                <td>{d.food}</td>
                <td>{d.category}</td>
                <td>{d.phoneno}</td>
                <td>{d.date}</td>
                <td>{d.address}</td>
                <td>{d.quantity}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No assigned donations found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProfile;
