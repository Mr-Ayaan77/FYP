import React, { useState } from 'react';

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
      <div className="regform" style={{ maxWidth: '400px', width: '100%', background: '#fff', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <form action="signin.php" method="POST">
          <p className="logo" style={{ fontSize: '1.5rem', textAlign: 'center' }}>
            Food <b style={{ color: '#06C167' }}>Donate</b>
          </p>
          <p id="heading" style={{ textAlign: 'center', marginBottom: '1rem' }}>Welcome back!</p>

          <div className="input" style={{ marginBottom: '1rem' }}>
            <input
              type="email"
              placeholder="Email address"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

          <div className="password" style={{ marginBottom: '1rem' }}>
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>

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
            >
              Sign In
            </button>
          </div>

          <div className="signin-up" style={{ textAlign: 'center', marginTop: '1rem' }}>
            <p>Don't have an account? <a href="signup.php">Register</a></p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
