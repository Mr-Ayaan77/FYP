import React, { useState, useEffect } from 'react';

const Delivery = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation on mount
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '100px',
        height: '100px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        top: '60%',
        right: '15%',
        width: '150px',
        height: '150px',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>

      {/* Main Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center'
      }}>
        
        {/* Delivery Animation/GIF Placeholder */}
        <div style={{
          width: '300px',
          height: '300px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2rem',
          transform: isVisible ? 'scale(1) rotate(0deg)' : 'scale(0.8) rotate(-10deg)',
          transition: 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          border: '3px solid rgba(255,255,255,0.2)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* If you have delivery.gif, replace this with: */}
          {/* <img src="/img/delivery.gif" alt="Delivery Animation" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: '17px'}} /> */}
          
          {/* Placeholder Animation */}
          <div style={{
            fontSize: '4rem',
            animation: 'bounce 2s infinite'
          }}>
            🚚
          </div>
        </div>

        {/* Success Message */}
        <div style={{
          background: 'rgba(255,255,255,0.95)',
          padding: '3rem 2rem',
          borderRadius: '20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          maxWidth: '500px',
          width: '100%',
          transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease-out 0.3s',
          color: '#333'
        }}>
          
          {/* Success Icon */}
          <div style={{
            width: '80px',
            height: '80px',
            background: '#06C167',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            fontSize: '2rem',
            animation: 'checkmark 1s ease-out 1s both'
          }}>
            ✅
          </div>

          <h1 style={{
            fontSize: '2.5rem',
            marginBottom: '1rem',
            color: '#06C167',
            fontWeight: 'bold'
          }}>
            Delivery Successful!
          </h1>

          <p style={{
            fontSize: '1.2rem',
            marginBottom: '2rem',
            color: '#666',
            lineHeight: '1.6'
          }}>
            Your food donation has been successfully delivered to those in need. Thank you for making a difference in our community!
          </p>

          {/* Delivery Details */}
          <div style={{
            background: '#f8f9fa',
            padding: '1.5rem',
            borderRadius: '10px',
            marginBottom: '2rem',
            textAlign: 'left'
          }}>
            <h3 style={{ marginBottom: '1rem', color: '#333' }}>Delivery Details:</h3>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Delivery Time:</strong> {new Date().toLocaleString()}
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Items Delivered:</strong> Fresh meals for 4 people
            </div>
            <div style={{ marginBottom: '0.5rem' }}>
              <strong>Location:</strong> Community Center, Downtown
            </div>
            <div>
              <strong>Volunteer:</strong> Sarah Johnson
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button style={{
              background: '#06C167',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '10px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontWeight: 'bold'
            }}>
              Track Another Delivery
            </button>
            
            <button style={{
              background: 'transparent',
              color: '#06C167',
              border: '2px solid #06C167',
              padding: '1rem 2rem',
              borderRadius: '10px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontWeight: 'bold'
            }}>
              Donate Again
            </button>
          </div>
        </div>

        {/* Thank You Message */}
        <div style={{
          marginTop: '2rem',
          color: 'rgba(255,255,255,0.9)',
          fontSize: '1.1rem',
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease-out 0.6s'
        }}>
          🙏 Together, we're building a world with less waste and more care.
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-30px);
          }
          60% {
            transform: translateY(-15px);
          }
        }

        @keyframes checkmark {
          0% {
            transform: scale(0);
          }
          50% {
            transform: scale(1.3);
          }
          100% {
            transform: scale(1);
          }
        }

        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default Delivery;