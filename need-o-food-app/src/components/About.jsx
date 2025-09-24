import React, { useState } from 'react';

const About = () => {
  const [activeTab, setActiveTab] = useState('mission');

  return (
    <div style={{
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
      background: '#f8f9fa'
    }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{
            fontSize: '3rem',
            marginBottom: '1rem',
            fontWeight: 'bold'
          }}>
            About Need O FOOD
          </h1>
          <p style={{
            fontSize: '1.3rem',
            lineHeight: '1.6',
            opacity: '0.9'
          }}>
            We're on a mission to connect surplus food with people who need it, 
            reducing waste and fighting hunger in our communities.
          </p>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '2rem',
            padding: '1rem'
          }}>
            {[
              { id: 'mission', label: 'Our Mission' },
              { id: 'story', label: 'Our Story' },
              { id: 'team', label: 'Our Team' },
              { id: 'impact', label: 'Impact' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: activeTab === tab.id ? '#06C167' : 'transparent',
                  color: activeTab === tab.id ? 'white' : '#333',
                  border: activeTab === tab.id ? 'none' : '2px solid #06C167',
                  padding: '1rem 2rem',
                  borderRadius: '25px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  transition: 'all 0.3s ease'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          {/* Mission Tab */}
          {activeTab === 'mission' && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '3rem',
              alignItems: 'center'
            }}>
              <div>
                <h2 style={{
                  fontSize: '2.5rem',
                  marginBottom: '1.5rem',
                  color: '#333'
                }}>
                  Our Mission
                </h2>
                <p style={{
                  fontSize: '1.2rem',
                  lineHeight: '1.8',
                  color: '#666',
                  marginBottom: '2rem'
                }}>
                  Need O FOOD exists to bridge the gap between food surplus and food insecurity. 
                  Every day, tons of perfectly good food goes to waste while millions of people 
                  struggle with hunger. We believe technology can solve this problem by creating 
                  efficient connections between donors, volunteers, and those in need.
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1.5rem'
                }}>
                  <div style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '10px',
                    textAlign: 'center',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌍</div>
                    <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>Sustainability</h4>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Reducing food waste for a better planet</p>
                  </div>
                  <div style={{
                    background: 'white',
                    padding: '1.5rem',
                    borderRadius: '10px',
                    textAlign: 'center',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🤝</div>
                    <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>Community</h4>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Bringing people together to help</p>
                  </div>
                </div>
              </div>
              <div style={{
                background: 'white',
                borderRadius: '15px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
              }}>
                {/* Replace with your about3.jpg image */}
                <div style={{
                  height: '400px',
                  background: 'linear-gradient(45deg, #06C167, #4CAF50)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '4rem',
                  color: 'white'
                }}>
                  🍽️
                </div>
              </div>
            </div>
          )}

          {/* Story Tab */}
          {activeTab === 'story' && (
            <div style={{ textAlign: 'center' }}>
              <h2 style={{
                fontSize: '2.5rem',
                marginBottom: '2rem',
                color: '#333'
              }}>
                Our Story
              </h2>
              <div style={{
                maxWidth: '800px',
                margin: '0 auto',
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: '#666'
              }}>
                <p style={{ marginBottom: '2rem' }}>
                  Need O FOOD was born from a simple observation: while restaurants and grocery stores 
                  throw away tons of perfectly good food daily, families in the same neighborhoods 
                  struggle to put meals on the table.
                </p>
                <p style={{ marginBottom: '2rem' }}>
                  Founded in 2023 by a group of passionate students and community volunteers, 
                  we started with a simple WhatsApp group connecting local restaurants with 
                  nearby shelters. What began as a small initiative has grown into a comprehensive 
                  platform serving thousands of people across multiple cities.
                </p>
                <p>
                  Today, we're proud to have facilitated over 10,000 meals, partnered with 
                  50+ restaurants and organizations, and built a community of dedicated volunteers 
                  who believe in the power of sharing.
                </p>
              </div>

              {/* Timeline */}
              <div style={{
                marginTop: '4rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '2rem'
              }}>
                {[
                  { year: '2023', title: 'Founded', desc: 'Started with a WhatsApp group' },
                  { year: '2024', title: 'Growth', desc: 'Launched mobile platform' },
                  { year: '2025', title: 'Scale', desc: 'Serving 5 cities' }
                ].map((item, index) => (
                  <div key={index} style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: '15px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{
                      fontSize: '2rem',
                      fontWeight: 'bold',
                      color: '#06C167',
                      marginBottom: '0.5rem'
                    }}>
                      {item.year}
                    </div>
                    <h4 style={{ color: '#333', marginBottom: '0.5rem' }}>{item.title}</h4>
                    <p style={{ color: '#666' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Team Tab */}
          {activeTab === 'team' && (
            <div>
              <h2 style={{
                fontSize: '2.5rem',
                marginBottom: '3rem',
                color: '#333',
                textAlign: 'center'
              }}>
                Meet Our Team
              </h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '2rem'
              }}>
                {[
                  { name: 'Sarah Johnson', role: 'Founder & CEO', bio: 'Passionate about social impact and technology.' },
                  { name: 'Mike Chen', role: 'CTO', bio: 'Building scalable solutions for social good.' },
                  { name: 'Emily Rodriguez', role: 'Community Manager', bio: 'Connecting communities one meal at a time.' },
                  { name: 'David Kim', role: 'Operations Lead', bio: 'Ensuring efficient food distribution.' }
                ].map((member, index) => (
                  <div key={index} style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: '15px',
                    textAlign: 'center',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                    transition: 'transform 0.3s ease'
                  }}>
                    <div style={{
                      width: '100px',
                      height: '100px',
                      borderRadius: '50%',
                      background: 'linear-gradient(45deg, #06C167, #4CAF50)',
                      margin: '0 auto 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem',
                      color: 'white'
                    }}>
                      👤
                    </div>
                    <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>{member.name}</h3>
                    <p style={{ color: '#06C167', fontWeight: 'bold', marginBottom: '1rem' }}>{member.role}</p>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>{member.bio}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Impact Tab */}
          {activeTab === 'impact' && (
            <div>
              <h2 style={{
                fontSize: '2.5rem',
                marginBottom: '3rem',
                color: '#333',
                textAlign: 'center'
              }}>
                Our Impact
              </h2>
              
              {/* Stats Grid */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '2rem',
                marginBottom: '4rem'
              }}>
                {[
                  { number: '15,234', label: 'Meals Delivered', icon: '🍽️' },
                  { number: '1,567', label: 'Active Donors', icon: '👥' },
                  { number: '234', label: 'Volunteers', icon: '🤝' },
                  { number: '45', label: 'Partner Organizations', icon: '🏢' },
                  { number: '12', label: 'Cities Served', icon: '🌆' },
                  { number: '5,670', label: 'Pounds of Food Saved', icon: '♻️' }
                ].map((stat, index) => (
                  <div key={index} style={{
                    background: 'white',
                    padding: '2rem',
                    borderRadius: '15px',
                    textAlign: 'center',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                    <div style={{
                      fontSize: '2.5rem',
                      fontWeight: 'bold',
                      color: '#06C167',
                      marginBottom: '0.5rem'
                    }}>
                      {stat.number}
                    </div>
                    <div style={{ color: '#666', fontWeight: 'bold' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Impact Stories */}
              <div style={{
                background: 'white',
                padding: '3rem',
                borderRadius: '15px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ color: '#333', marginBottom: '2rem', textAlign: 'center' }}>Impact Stories</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                  gap: '2rem'
                }}>
                  <div style={{
                    padding: '1.5rem',
                    background: '#f8f9fa',
                    borderRadius: '10px',
                    borderLeft: '4px solid #06C167'
                  }}>
                    <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem' }}>
                      "Thanks to Need O FOOD, our community center can now provide fresh meals 
                      to 50+ families every week. The impact on our neighborhood has been incredible."
                    </p>
                    <div style={{ color: '#333', fontWeight: 'bold' }}>- Maria Santos, Community Center Director</div>
                  </div>
                  <div style={{
                    padding: '1.5rem',
                    background: '#f8f9fa',
                    borderRadius: '10px',
                    borderLeft: '4px solid #06C167'
                  }}>
                    <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '1rem' }}>
                      "As a restaurant owner, I love knowing that our surplus food helps families 
                      instead of ending up in landfills. It's a win-win for everyone."
                    </p>
                    <div style={{ color: '#333', fontWeight: 'bold' }}>- Ahmed Khan, Restaurant Owner</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Map Section */}
      <section style={{
        background: 'white',
        padding: '4rem 2rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: '2.5rem',
            marginBottom: '2rem',
            color: '#333'
          }}>
            Where We Serve
          </h2>
          <div style={{
            background: '#f8f9fa',
            height: '400px',
            borderRadius: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #e9ecef'
          }}>
            {/* Map placeholder - you can integrate Google Maps or any map service here */}
            <div style={{
              textAlign: 'center',
              color: '#666'
            }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🗺️</div>
              <h3 style={{ marginBottom: '1rem' }}>Interactive Map Coming Soon</h3>
              <p>Currently serving: New York, Los Angeles, Chicago, Houston, and Phoenix</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{
        background: '#06C167',
        color: 'white',
        padding: '4rem 2rem',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: '2.5rem',
            marginBottom: '1rem'
          }}>
            Join Our Mission
          </h2>
          <p style={{
            fontSize: '1.2rem',
            marginBottom: '2rem',
            opacity: '0.9'
          }}>
            Whether you want to donate food, volunteer for deliveries, or partner with us, 
            there are many ways to get involved and make a difference.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button style={{
              background: 'white',
              color: '#06C167',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.3s ease'
            }}>
              Become a Volunteer
            </button>
            <button style={{
              background: 'transparent',
              color: 'white',
              border: '2px solid white',
              padding: '1rem 2rem',
              borderRadius: '10px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'transform 0.3s ease'
            }}>
              Partner With Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;