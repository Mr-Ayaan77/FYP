import React, { useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';

// Core pages
import About from './components/About';
import Contact from './components/Contact';
import Home from './components/Home';
import Delivery from './components/Delivery';
import Profile from './components/Profile';
import DonateForm from './components/DonateForm';

// Auth pages
import SignUp from './components/SignUp'; // User signup
import SignUpRoleSelect from './components/SignUpRoleSelect';
import AdminSignUp from './components/admin/AdminSignUp';
import DeliverySignUp from './components/delivery/DeliverySignUp';

// Admin specific pages
import AdminDashboard from './components/admin/AdminDashboard';         // admin home/dashboard
import DonationAssignment from './components/admin/DonationAssignment'; // assign donation to volunteer

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [loggedInUser, setLoggedInUser] = useState(null); // Store logged-in user
  const [showDropdown, setShowDropdown] = useState(false);

  // This would normally be set by your backend API after login/signup
  const handleSignupSuccess = (userData) => {
    setLoggedInUser(userData);
    if(userData.role === 'admin'){
      setCurrentPage('admin-dashboard');
    } else {
      setCurrentPage('home');
    }
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setShowDropdown(false);
    setCurrentPage('home');
    
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      case 'delivery': return <Delivery />;
      case 'signup-select':
        return (
          <SignUpRoleSelect
            onSelectRole={(role) => {
              if (role === 'admin') setCurrentPage('signup-admin');
              else if (role === 'user') setCurrentPage('signup-user');
              else if (role === 'delivery') setCurrentPage('signup-delivery');
            }}
          />
        );
      case 'signup-user': return <SignUp onSignupSuccess={handleSignupSuccess} />;
      case 'signup-admin': return <AdminSignUp onSignupSuccess={handleSignupSuccess} />;
      case 'signup-delivery': return <DeliverySignUp onSignupSuccess={handleSignupSuccess} />;
      case 'donate': return <DonateForm />;
      case 'profile': return <Profile />;

      // Admin pages
      case 'admin-dashboard': return <AdminDashboard loggedInUser={loggedInUser} />;
      case 'donation-assignment': return <DonationAssignment />;

      default: return <Home />;
    }
  };

  const navButtonStyle = (page) => ({
    background: currentPage === page ? '#06C167' : 'transparent',
    color: currentPage === page ? 'white' : '#333',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer'
  });

  return (
    <div className="App">
      {/* Navigation */}
      <nav style={{
        background: '#fff',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          Need O <span style={{ color: '#06C167' }}>FOOD</span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <button onClick={() => setCurrentPage('home')} style={navButtonStyle('home')}>Home</button>
          <button onClick={() => setCurrentPage('about')} style={navButtonStyle('about')}>About</button>
          <button onClick={() => setCurrentPage('donate')} style={navButtonStyle('donate')}>Donate</button>
          <button onClick={() => setCurrentPage('contact')} style={navButtonStyle('contact')}>Contact</button>

          {loggedInUser && loggedInUser.role === 'admin' && (
            <>
              <button onClick={() => setCurrentPage('admin-dashboard')} style={navButtonStyle('admin-dashboard')}>Admin Dashboard</button>
              <button onClick={() => setCurrentPage('donation-assignment')} style={navButtonStyle('donation-assignment')}>Assign Donations</button>
            </>
          )}

          <button onClick={() => setCurrentPage('profile')} style={navButtonStyle('profile')}>Profile</button>

          {!loggedInUser && (
            <button onClick={() => setCurrentPage('signup-select')} style={navButtonStyle('signup-select')}>Sign Up</button>
          )}

          {loggedInUser && (
            <div style={{ position: 'relative' }}>
              <FaUserCircle
                size={28}
                style={{ cursor: 'pointer', color: '#06C167' }}
                onClick={() => setShowDropdown(!showDropdown)}
              />
              {showDropdown && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '40px',
                  background: '#fff',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                  width: '200px',
                  padding: '1rem',
                  zIndex: 10
                }}>
                  <p><strong>{loggedInUser.name}</strong></p>
                  <p>{loggedInUser.role}</p>
                  <p style={{ fontSize: '0.85rem', color: '#555' }}>{loggedInUser.email}</p>
                  <button
                    onClick={handleLogout}
                    style={{
                      marginTop: '0.5rem',
                      background: 'red',
                      color: '#fff',
                      border: 'none',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      width: '100%'
                    }}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
