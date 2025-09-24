import React, { useState } from 'react';

function SignUp({ onSignupSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    gender: ''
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
    e.preventDefault(); // prevent full page reload
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('signup.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          gender: formData.gender,
          sign: 'true'
        })
      });

      const text = await response.text();

      if (text.includes('Account already exists')) {
        setMessage('❌ Account already exists.');
      } else if (text.toLowerCase().includes('data not saved')) {
        setMessage('❌ Error saving data.');
      } else {
        setMessage('✅ Account created successfully!');
        if (onSignupSuccess) {
          onSignupSuccess({
            name: formData.name,
            email: formData.email,
            role: 'User'
          });
        }
      }
    } catch (error) {
      setMessage('❌ An error occurred.');
    }

    setLoading(false);
  };

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
      <div className="regform" style={{ maxWidth: '450px', width: '100%', background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <p className="logo" style={{ fontSize: '1.5rem', textAlign: 'center' }}>
          Food <b style={{ color: '#06C167' }}>Donate</b>
        </p>
        <p id="heading" style={{ textAlign: 'center', marginBottom: '1rem' }}>Create your account</p>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="input" style={{ marginBottom: '1rem' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '0.25rem' }}>User name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          {/* Email */}
          <div className="input" style={{ marginBottom: '1rem' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '0.25rem' }}>Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          {/* Password */}
          <div className="password" style={{ marginBottom: '1rem' }}>
            <label htmlFor="password" style={{ display: 'block', marginBottom: '0.25rem' }}>Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          {/* Gender */}
          <div className="radio" style={{ marginBottom: '1rem' }}>
            <label style={{ marginRight: '1rem' }}>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
                required
              /> Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleChange}
              /> Female
            </label>
          </div>

          {/* Submit */}
          <div className="btn" style={{ textAlign: 'center' }}>
            <button
              type="submit"
              name="sign"
              style={{
                background: '#06C167',
                color: '#fff',
                padding: '0.75rem 2rem',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
              disabled={loading}
            >
              {loading ? 'Creating...' : 'Continue'}
            </button>
          </div>

          {/* Status message */}
          {message && (
            <p style={{ marginTop: '1rem', textAlign: 'center', color: message.startsWith('✅') ? 'green' : 'red' }}>
              {message}
            </p>
          )}

          {/* Sign in link */}
          <div className="signin-up" style={{ textAlign: 'center', marginTop: '1rem' }}>
            <p style={{ fontSize: '0.95rem' }}>
              Already have an account? <a href="signin.php">Sign in</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
