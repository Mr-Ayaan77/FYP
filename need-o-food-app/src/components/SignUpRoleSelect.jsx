import React from 'react';
import { FaUserShield, FaUser, FaMotorcycle } from 'react-icons/fa';

function SignUpRoleSelect({ onSelectRole }) {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#333' }}>
        Choose Your Role
      </h2>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        flexWrap: 'wrap'
      }}>
        {/* Admin */}
        <div
          onClick={() => onSelectRole('admin')}
          style={cardStyle}
        >
          <FaUserShield size={50} color="#fff" />
          <h3 style={cardTitle}>Admin</h3>
          <p style={cardDesc}>Manage users, orders, and platform settings</p>
        </div>

        {/* User */}
        <div
          onClick={() => onSelectRole('user')}
          style={cardStyle}
        >
          <FaUser size={50} color="#fff" />
          <h3 style={cardTitle}>User</h3>
          <p style={cardDesc}>Order food, track deliveries, and donate</p>
        </div>

        {/* Delivery */}
        <div
          onClick={() => onSelectRole('delivery')}
          style={cardStyle}
        >
          <FaMotorcycle size={50} color="#fff" />
          <h3 style={cardTitle}>Delivery</h3>
          <p style={cardDesc}>Deliver orders and manage assigned tasks</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: '#06C167',
  color: '#fff',
  borderRadius: '12px',
  padding: '2rem',
  width: '250px',
  cursor: 'pointer',
  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  textAlign: 'center'
};

const cardTitle = {
  fontSize: '1.5rem',
  marginTop: '1rem',
  marginBottom: '0.5rem'
};

const cardDesc = {
  fontSize: '0.95rem',
  opacity: 0.9
};

// Add hover effect using inline style trick
cardStyle[':hover'] = {
  transform: 'scale(1.05)',
  boxShadow: '0 6px 18px rgba(0,0,0,0.3)'
};

export default SignUpRoleSelect;
