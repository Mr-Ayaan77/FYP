import React, { useEffect, useState } from 'react';

function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, feedbacks: 0, donations: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    fetch('http://localhost/backend/api/admin_stats.php', { credentials: 'include' })
      .then(res => res.json())
      .then(data => {
        if (!data.error) {
          setStats(data.stats);
          setRecent(data.recent);
        }
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Admin Dashboard</h1>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <div className="stat-box">Users: {stats.users}</div>
        <div className="stat-box">Feedbacks: {stats.feedbacks}</div>
        <div className="stat-box">Donations: {stats.donations}</div>
      </div>

      <h2>Recent Donations</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Food</th>
            <th>Category</th>
            <th>Phone</th>
            <th>Date</th>
            <th>Address</th>
            <th>Qty</th>
          </tr>
        </thead>
        <tbody>
          {recent.length > 0 ? (
            recent.map((row, i) => (
              <tr key={i}>
                <td>{row.name}</td>
                <td>{row.food}</td>
                <td>{row.category}</td>
                <td>{row.phoneno}</td>
                <td>{row.date}</td>
                <td>{row.address}</td>
                <td>{row.quantity}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No donations found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
