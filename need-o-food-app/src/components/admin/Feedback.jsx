import React, { useEffect, useState } from "react";

export default function Feedback() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/backend/api/get_feedback.php")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setFeedbackList(data.feedback);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching feedback:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading feedback...</p>;

  return (
    <div className="table-container">
      <h2>Feedback</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
          </tr>
        </thead>
        <tbody>
          {feedbackList.length > 0 ? (
            feedbackList.map((fb, index) => (
              <tr key={index}>
                <td>{fb.name}</td>
                <td>{fb.email}</td>
                <td>{fb.message}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No feedback available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
