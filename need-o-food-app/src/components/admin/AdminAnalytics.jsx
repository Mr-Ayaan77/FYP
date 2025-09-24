import React, { useEffect, useState } from "react";

function AdminAnalytics() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalFeedbacks: 0,
    totalDonations: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/backend/api/get_analytics.php")
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setStats(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Error fetching analytics data");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading analytics...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Analytics</h2>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <div style={boxStyle}>
          <i className="uil uil-user" style={{ fontSize: "2rem" }}></i>
          <h4>Total Users</h4>
          <p>{stats.totalUsers}</p>
        </div>

        <div style={boxStyle}>
          <i className="uil uil-comments" style={{ fontSize: "2rem" }}></i>
          <h4>Feedbacks</h4>
          <p>{stats.totalFeedbacks}</p>
        </div>

        <div style={boxStyle}>
          <i className="uil uil-heart" style={{ fontSize: "2rem" }}></i>
          <h4>Total Donations</h4>
          <p>{stats.totalDonations}</p>
        </div>
      </div>
    </div>
  );
}

const boxStyle = {
  flex: "1",
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  textAlign: "center",
};

export default AdminAnalytics;
