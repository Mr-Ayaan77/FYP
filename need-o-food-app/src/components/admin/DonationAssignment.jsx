import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function AssignDonation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [donation, setDonation] = useState(null);
  const [form, setForm] = useState({
    volunteer_name: "",
    volunteer_phone: "",
    assignment_status: "Pending",
    notes: "",
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch donation details
  useEffect(() => {
    fetch(`/backend/api/get_donation.php?id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setMessage(data.error);
        } else {
          setDonation(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setMessage("Error fetching donation details");
        setLoading(false);
      });
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("/backend/api/assign_donation.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ donation_id: id, ...form }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert(data.message);
          navigate("/admin/donations");
        } else {
          alert(data.error || "Assignment failed");
        }
      })
      .catch(() => alert("Error submitting assignment"));
  };

  if (loading) return <p>Loading...</p>;
  if (message) return <p>{message}</p>;

  return (
    <div className="assign-container" style={{ padding: "20px" }}>
      <h2>Assign Donation</h2>

      {/* Donation Details */}
      {donation && (
        <div className="donation-details" style={{ marginBottom: "20px" }}>
          <h3>Donation Information</h3>
          <p><strong>Name:</strong> {donation.name}</p>
          <p><strong>Food:</strong> {donation.food}</p>
          <p><strong>Category:</strong> {donation.category}</p>
          <p><strong>Quantity:</strong> {donation.quantity}</p>
          <p><strong>Phone:</strong> {donation.phoneno}</p>
          <p><strong>Address:</strong> {donation.address}</p>
          <p><strong>Date/Time:</strong> {donation.date}</p>
        </div>
      )}

      {/* Assignment Form */}
      <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
        <div className="form-group">
          <label>Volunteer Name</label>
          <input
            type="text"
            name="volunteer_name"
            value={form.volunteer_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Volunteer Phone</label>
          <input
            type="text"
            name="volunteer_phone"
            value={form.volunteer_phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            name="assignment_status"
            value={form.assignment_status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="form-group">
          <label>Notes (Optional)</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" style={{ background: "#06C167", color: "white", padding: "10px", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Assign Donation
        </button>
      </form>
    </div>
  );
}

export default AssignDonation;
