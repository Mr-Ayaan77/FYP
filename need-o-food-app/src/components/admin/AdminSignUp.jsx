import React, { useState } from 'react';

function AdminSignUp({ onSignupSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('admin_signup.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          sign: 'true'
        })
      });

      const text = await response.text();

      if (text.includes('Account already exists')) {
        setMessage('❌ Account already exists.');
      } else if (text.toLowerCase().includes('data not saved')) {
        setMessage('❌ Error saving data.');
      } else {
        setMessage('✅ Admin account created successfully!');
        if (onSignupSuccess) {
          onSignupSuccess({
            name: formData.name,
            email: formData.email,
            role: 'Admin'
          });
        }
      }
    } catch (error) {
      setMessage('❌ An error occurred.');
    }

    setLoading(false);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: '450px', width: '100%', background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Admin Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required style={inputStyle} />

          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />

          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required style={inputStyle} />

          <button type="submit" style={buttonStyle} disabled={loading}>
            {loading ? 'Creating...' : 'Create Admin Account'}
          </button>

          {message && (
            <p style={{ marginTop: '1rem', textAlign: 'center', color: message.startsWith('✅') ? 'green' : 'red' }}>
              {message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '0.75rem', marginBottom: '1rem', borderRadius: '4px', border: '1px solid #ccc' };
const buttonStyle = { background: '#06C167', color: '#fff', padding: '0.75rem 2rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', width: '100%' };

export default AdminSignUp;
