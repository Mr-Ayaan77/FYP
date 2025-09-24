import React from 'react';

const Home = () => {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      color: 'white'
    }}>
      {/* Hero Section */}
      <section style={{
        padding: '4rem 2rem',
        textAlign: 'center',
        background: 'rgba(0,0,0,0.4)',
        backgroundImage: 'url("https://images.unsplash.com/photo-1600891964599-f61ba0e24092")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <h1 style={{
          fontSize: '3rem',
          marginBottom: '1rem',
          fontWeight: 'bold'
        }}>
          Welcome to Need O FOOD
        </h1>
        <p style={{
          fontSize: '1.2rem',
          marginBottom: '2rem',
          maxWidth: '600px',
          margin: '0 auto 2rem'
        }}>
          Connecting those who have with those who need. Together, we can end food waste and hunger in our community.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            background: '#06C167',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1.1rem',
            cursor: 'pointer'
          }}>
            Donate Food
          </button>
          <button style={{
            background: 'transparent',
            color: 'white',
            border: '2px solid white',
            padding: '1rem 2rem',
            borderRadius: '8px',
            fontSize: '1.1rem',
            cursor: 'pointer'
          }}>
            Request Food
          </button>
        </div>
      </section>

      {/* Mission Section */}
      <section style={{
        padding: '4rem 2rem',
        background: '#f8f9fa',
        color: '#333',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Our Mission</h2>
        <p style={{
          maxWidth: '800px',
          margin: '0 auto',
          fontSize: '1.1rem'
        }}>
          At Need O Food, our mission is simple: prevent food from going to waste while ensuring every person has access to nutritious meals.
          Through community connections, dedicated volunteers, and technology, we bridge the gap between surplus and need.
        </p>
        <img 
          src="https://images.unsplash.com/photo-1606788075761-9a4d31ef8d0f" 
          alt="Volunteers working" 
          style={{
            marginTop: '2rem',
            width: '100%',
            maxWidth: '800px',
            borderRadius: '12px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}
        />
      </section>

      {/* Features Section */}
      <section style={{
        padding: '4rem 2rem',
        background: 'white',
        color: '#333'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.5rem',
            marginBottom: '3rem'
          }}>
            How It Works
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { icon: '🍽️', title: 'Donate', text: 'Share your excess food with those who need it most in your community.', img: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0' },
              { icon: '🚚', title: 'Deliver', text: 'Our network of volunteers ensures safe and timely delivery to those in need.', img: 'https://images.unsplash.com/photo-1604894028244-858b1a3fdbe3' },
              { icon: '❤️', title: 'Impact', text: 'Track your contributions and see the positive impact you\'re making.', img: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7' }
            ].map((feature, index) => (
              <div key={index} style={{
                background: '#f8f9fa',
                padding: '2rem',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <img 
                  src={feature.img} 
                  alt={feature.title} 
                  style={{
                    width: '100%',
                    height: '180px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '1rem'
                  }}
                />
                <div style={{
                  width: '60px',
                  height: '60px',
                  background: '#06C167',
                  borderRadius: '50%',
                  margin: '0 auto 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{ marginBottom: '1rem' }}>{feature.title}</h3>
                <p>{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        padding: '4rem 2rem',
        background: '#06C167',
        color: 'white'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Our Impact</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { number: '1,234', label: 'Meals Delivered' },
              { number: '567', label: 'Active Donors' },
              { number: '89', label: 'Volunteers' },
              { number: '12', label: 'Partner Organizations' }
            ].map((stat, index) => (
              <div key={index}>
                <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{stat.number}</div>
                <div style={{ fontSize: '1.1rem' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Call to Action */}
      <footer style={{
        background: '#333',
        color: 'white',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <h3>Join Us in Making a Difference</h3>
        <p>Sign up today to become a donor, volunteer, or partner organization.</p>
        <button style={{
          background: '#06C167',
          color: 'white',
          border: 'none',
          padding: '0.8rem 1.5rem',
          borderRadius: '8px',
          fontSize: '1rem',
          cursor: 'pointer',
          marginTop: '1rem'
        }}>
          Get Involved
        </button>
      </footer>
    </div>
  );
};

export default Home;
