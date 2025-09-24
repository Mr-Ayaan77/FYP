import React, { useState } from 'react';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [editMode, setEditMode] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    organizationType: 'Restaurant',
    organizationName: 'Green Leaf Bistro',
    address: '123 Main Street, Downtown, NY 10001',
    joinDate: 'January 2024',
    totalDonations: 45,
    mealsProvided: 234,
    wasteReduced: '1,250 lbs',
    impactScore: 892
  });

  const handleInputChange = (e) => {
    setUserProfile({
      ...userProfile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    setEditMode(false);
    // Here you would typically save to backend
    alert('Profile updated successfully!');
  };

  // Mock data for donations history
  const donationHistory = [
    {
      id: 1,
      date: '2025-08-05',
      foodType: 'Fresh salads and sandwiches',
      quantity: '15 meals',
      status: 'Delivered',
      recipient: 'Downtown Community Center'
    },
    {
      id: 2,
      date: '2025-08-02',
      foodType: 'Baked goods',
      quantity: '20 pastries',
      status: 'Delivered',
      recipient: 'Hope Family Shelter'
    },
    {
      id: 3,
      date: '2025-07-28',
      foodType: 'Soup and bread',
      quantity: '25 servings',
      status: 'Delivered',
      recipient: 'Senior Care Center'
    },
    {
      id: 4,
      date: '2025-07-25',
      foodType: 'Fresh vegetables',
      quantity: '10 kg',
      status: 'Picked up',
      recipient: 'Local Food Bank'
    }
  ];

  const achievements = [
    { icon: '🏆', title: 'Super Donor', description: 'Made 25+ donations', unlocked: true },
    { icon: '🌟', title: 'Community Hero', description: 'Fed 100+ people', unlocked: true },
    { icon: '♻️', title: 'Waste Warrior', description: 'Saved 500+ lbs of food', unlocked: true },
    { icon: '🎯', title: 'Consistency Champion', description: 'Donate monthly for 6 months', unlocked: false },
    { icon: '👑', title: 'Impact Legend', description: 'Reach 1000 impact score', unlocked: false },
    { icon: '🤝', title: 'Partnership Pro', description: 'Partner with 5+ organizations', unlocked: false }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8f9fa',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3rem',
              border: '4px solid rgba(255,255,255,0.3)'
            }}>
              👤
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                {userProfile.name}
              </h1>
              <p style={{ fontSize: '1.2rem', opacity: '0.9', marginBottom: '0.5rem' }}>
                {userProfile.organizationType} • {userProfile.organizationName}
              </p>
              <p style={{ opacity: '0.8' }}>
                Member since {userProfile.joinDate}
              </p>
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              style={{
                background: editMode ? '#dc3545' : 'rgba(255,255,255,0.2)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.5)',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '1rem',
                fontWeight: 'bold'
              }}
            >
              {editMode ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '2rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            gap: '2rem',
            padding: '1rem 2rem',
            flexWrap: 'wrap'
          }}>
            {[
              { id: 'overview', label: 'Overview', icon: '📊' },
              { id: 'donations', label: 'Donation History', icon: '📋' },
              { id: 'achievements', label: 'Achievements', icon: '🏆' },
              { id: 'settings', label: 'Settings', icon: '⚙️' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: activeTab === tab.id ? '#06C167' : 'transparent',
                  color: activeTab === tab.id ? 'white' : '#333',
                  border: 'none',
                  padding: '1rem 1.5rem',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.3s ease'
                }}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats Cards */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '15px',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: '#06C167',
                  marginBottom: '0.5rem'
                }}>
                  {userProfile.totalDonations}
                </div>
                <div style={{ color: '#666', fontWeight: 'bold' }}>Total Donations</div>
              </div>

              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '15px',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: '#06C167',
                  marginBottom: '0.5rem'
                }}>
                  {userProfile.mealsProvided}
                </div>
                <div style={{ color: '#666', fontWeight: 'bold' }}>Meals Provided</div>
              </div>

              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '15px',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: '#06C167',
                  marginBottom: '0.5rem'
                }}>
                  {userProfile.wasteReduced}
                </div>
                <div style={{ color: '#666', fontWeight: 'bold' }}>Waste Reduced</div>
              </div>

              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '15px',
                textAlign: 'center',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: '#06C167',
                  marginBottom: '0.5rem'
                }}>
                  {userProfile.impactScore}
                </div>
                <div style={{ color: '#666', fontWeight: 'bold' }}>Impact Score</div>
              </div>
            </div>

            {/* Recent Activity */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
              gap: '2rem'
            }}>
              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <h2 style={{ color: '#333', marginBottom: '1.5rem' }}>Recent Activity</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {donationHistory.slice(0, 3).map((donation) => (
                    <div key={donation.id} style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '1rem',
                      background: '#f8f9fa',
                      borderRadius: '8px',
                      borderLeft: '4px solid #06C167'
                    }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        background: '#06C167',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        🍽️
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 'bold', color: '#333' }}>
                          {donation.foodType}
                        </div>
                        <div style={{ color: '#666', fontSize: '0.9rem' }}>
                          {donation.quantity} • {donation.date}
                        </div>
                      </div>
                      <div style={{
                        background: donation.status === 'Delivered' ? '#e8f5e8' : '#fff3e0',
                        color: donation.status === 'Delivered' ? '#06C167' : '#ff9800',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 'bold'
                      }}>
                        {donation.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact Chart Placeholder */}
              <div style={{
                background: 'white',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                <h2 style={{ color: '#333', marginBottom: '1.5rem' }}>Monthly Impact</h2>
                <div style={{
                  height: '250px',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📈</div>
                  <div style={{ color: '#666' }}>
                    <strong>Impact Analytics</strong>
                    <br />
                    Chart visualization coming soon
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Donations Tab */}
        {activeTab === 'donations' && (
          <div>
            <div style={{
              background: 'white',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '2rem',
                borderBottom: '1px solid #e9ecef'
              }}>
                <h2 style={{ color: '#333', marginBottom: '1rem' }}>Donation History</h2>
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  alignItems: 'center'
                }}>
                  <input
                    type="text"
                    placeholder="Search donations..."
                    style={{
                      padding: '0.5rem 1rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      minWidth: '200px'
                    }}
                  />
                  <select style={{
                    padding: '0.5rem 1rem',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    background: 'white'
                  }}>
                    <option>All Status</option>
                    <option>Delivered</option>
                    <option>Picked up</option>
                    <option>Pending</option>
                  </select>
                </div>
              </div>

              <div style={{ overflowX: 'auto' }}>
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse'
                }}>
                  <thead>
                    <tr style={{ background: '#f8f9fa' }}>
                      <th style={{
                        padding: '1rem',
                        textAlign: 'left',
                        fontWeight: 'bold',
                        color: '#333',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        Date
                      </th>
                      <th style={{
                        padding: '1rem',
                        textAlign: 'left',
                        fontWeight: 'bold',
                        color: '#333',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        Food Type
                      </th>
                      <th style={{
                        padding: '1rem',
                        textAlign: 'left',
                        fontWeight: 'bold',
                        color: '#333',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        Quantity
                      </th>
                      <th style={{
                        padding: '1rem',
                        textAlign: 'left',
                        fontWeight: 'bold',
                        color: '#333',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        Recipient
                      </th>
                      <th style={{
                        padding: '1rem',
                        textAlign: 'left',
                        fontWeight: 'bold',
                        color: '#333',
                        borderBottom: '1px solid #e9ecef'
                      }}>
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {donationHistory.map((donation) => (
                      <tr key={donation.id}>
                        <td style={{
                          padding: '1rem',
                          borderBottom: '1px solid #e9ecef'
                        }}>
                          {donation.date}
                        </td>
                        <td style={{
                          padding: '1rem',
                          borderBottom: '1px solid #e9ecef'
                        }}>
                          {donation.foodType}
                        </td>
                        <td style={{
                          padding: '1rem',
                          borderBottom: '1px solid #e9ecef'
                        }}>
                          {donation.quantity}
                        </td>
                        <td style={{
                          padding: '1rem',
                          borderBottom: '1px solid #e9ecef'
                        }}>
                          {donation.recipient}
                        </td>
                        <td style={{
                          padding: '1rem',
                          borderBottom: '1px solid #e9ecef'
                        }}>
                          <span style={{
                            background: donation.status === 'Delivered' ? '#e8f5e8' : '#fff3e0',
                            color: donation.status === 'Delivered' ? '#06C167' : '#ff9800',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold'
                          }}>
                            {donation.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === 'achievements' && (
          <div>
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              marginBottom: '2rem'
            }}>
              <h2 style={{ color: '#333', marginBottom: '1.5rem' }}>Your Achievements</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem'
              }}>
                {achievements.map((achievement, index) => (
                  <div key={index} style={{
                    background: achievement.unlocked ? '#f8f9fa' : '#f5f5f5',
                    border: achievement.unlocked ? '2px solid #06C167' : '2px solid #e9ecef',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    textAlign: 'center',
                    opacity: achievement.unlocked ? 1 : 0.6,
                    position: 'relative'
                  }}>
                    <div style={{
                      fontSize: '3rem',
                      marginBottom: '1rem',
                      filter: achievement.unlocked ? 'none' : 'grayscale(100%)'
                    }}>
                      {achievement.icon}
                    </div>
                    <h3 style={{
                      color: achievement.unlocked ? '#06C167' : '#666',
                      marginBottom: '0.5rem'
                    }}>
                      {achievement.title}
                    </h3>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>
                      {achievement.description}
                    </p>
                    {achievement.unlocked && (
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: '#06C167',
                        color: 'white',
                        borderRadius: '50%',
                        width: '24px',
                        height: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.8rem'
                      }}>
                        ✓
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Progress to Next Achievement */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#333', marginBottom: '1.5rem' }}>Progress to Next Achievement</h3>
              <div style={{
                background: '#f8f9fa',
                padding: '1.5rem',
                borderRadius: '10px',
                border: '2px solid #06C167'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '1rem'
                }}>
                  <div style={{ fontSize: '2rem', marginRight: '1rem' }}>🎯</div>
                  <div>
                    <h4 style={{ color: '#333', marginBottom: '0.25rem' }}>Consistency Champion</h4>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>Donate monthly for 6 months</p>
                  </div>
                </div>
                <div style={{ marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ color: '#333', fontSize: '0.9rem' }}>Progress</span>
                    <span style={{ color: '#06C167', fontWeight: 'bold' }}>4/6 months</span>
                  </div>
                  <div style={{
                    background: '#e9ecef',
                    height: '8px',
                    borderRadius: '4px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      background: '#06C167',
                      height: '100%',
                      width: '66.7%',
                      borderRadius: '4px',
                      transition: 'width 0.3s ease'
                    }}></div>
                  </div>
                </div>
                <p style={{ color: '#666', fontSize: '0.8rem' }}>
                  Keep up the great work! Just 2 more months to unlock this achievement.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div>
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{ color: '#333', marginBottom: '2rem' }}>Profile Settings</h2>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '2rem'
              }}>
                <div>
                  <h3 style={{ color: '#333', marginBottom: '1rem' }}>Personal Information</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={userProfile.name}
                        onChange={handleInputChange}
                        disabled={!editMode}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e9ecef',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: editMode ? 'white' : '#f8f9fa'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={userProfile.email}
                        onChange={handleInputChange}
                        disabled={!editMode}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e9ecef',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: editMode ? 'white' : '#f8f9fa'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={userProfile.phone}
                        onChange={handleInputChange}
                        disabled={!editMode}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e9ecef',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: editMode ? 'white' : '#f8f9fa'
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 style={{ color: '#333', marginBottom: '1rem' }}>Organization Details</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                        Organization Name
                      </label>
                      <input
                        type="text"
                        name="organizationName"
                        value={userProfile.organizationName}
                        onChange={handleInputChange}
                        disabled={!editMode}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e9ecef',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: editMode ? 'white' : '#f8f9fa'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                        Organization Type
                      </label>
                      <select
                        name="organizationType"
                        value={userProfile.organizationType}
                        onChange={handleInputChange}
                        disabled={!editMode}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e9ecef',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: editMode ? 'white' : '#f8f9fa'
                        }}
                      >
                        <option value="Restaurant">Restaurant</option>
                        <option value="Grocery Store">Grocery Store</option>
                        <option value="Bakery">Bakery</option>
                        <option value="Catering">Catering Company</option>
                        <option value="Individual">Individual</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                        Address
                      </label>
                      <textarea
                        name="address"
                        value={userProfile.address}
                        onChange={handleInputChange}
                        disabled={!editMode}
                        rows="3"
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '2px solid #e9ecef',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          background: editMode ? 'white' : '#f8f9fa',
                          resize: 'vertical'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {editMode && (
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  marginTop: '2rem',
                  justifyContent: 'flex-end'
                }}>
                  <button
                    onClick={() => setEditMode(false)}
                    style={{
                      background: 'transparent',
                      color: '#666',
                      border: '2px solid #e9ecef',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      fontWeight: 'bold'
                    }}
                  >
                    Save Changes
                  </button>
                </div>
              )}

              {/* Notification Settings */}
              <div style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid #e9ecef'
              }}>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>Notification Preferences</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      defaultChecked
                      style={{ marginRight: '0.75rem' }}
                    />
                    <span style={{ color: '#333' }}>Email notifications for donation updates</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      defaultChecked
                      style={{ marginRight: '0.75rem' }}
                    />
                    <span style={{ color: '#333' }}>SMS notifications for urgent pickups</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      defaultChecked
                      style={{ marginRight: '0.75rem' }}
                    />
                    <span style={{ color: '#333' }}>Monthly impact reports</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      style={{ marginRight: '0.75rem' }}
                    />
                    <span style={{ color: '#333' }}>Marketing and promotional emails</span>
                  </label>
                </div>
              </div>

              {/* Privacy & Security */}
              <div style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid #e9ecef'
              }}>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>Privacy & Security</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button style={{
                    background: 'transparent',
                    color: '#06C167',
                    border: '2px solid #06C167',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    textAlign: 'left'
                  }}>
                    Change Password
                  </button>
                  <button style={{
                    background: 'transparent',
                    color: '#06C167',
                    border: '2px solid #06C167',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    textAlign: 'left'
                  }}>
                    Download My Data
                  </button>
                  <button style={{
                    background: 'transparent',
                    color: '#dc3545',
                    border: '2px solid #dc3545',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    textAlign: 'left'
                  }}>
                    Delete Account
                  </button>
                </div>
              </div>

              {/* Account Statistics */}
              <div style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid #e9ecef'
              }}>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>Account Statistics</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem'
                }}>
                  <div style={{
                    background: '#f8f9fa',
                    padding: '1rem',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#06C167' }}>4.9</div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>Average Rating</div>
                  </div>
                  <div style={{
                    background: '#f8f9fa',
                    padding: '1rem',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#06C167' }}>98%</div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>Success Rate</div>
                  </div>
                  <div style={{
                    background: '#f8f9fa',
                    padding: '1rem',
                    borderRadius: '8px',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#06C167' }}>12</div>
                    <div style={{ color: '#666', fontSize: '0.9rem' }}>Days Active</div>
                  </div>
                </div>
              </div>

              {/* Support & Help */}
              <div style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid #e9ecef'
              }}>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>Support & Help</h3>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem'
                }}>
                  <button style={{
                    background: '#f8f9fa',
                    border: '2px solid #e9ecef',
                    padding: '1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>📞</span>
                      <div>
                        <div style={{ fontWeight: 'bold', color: '#333' }}>Contact Support</div>
                        <div style={{ color: '#666', fontSize: '0.8rem' }}>Get help with your account</div>
                      </div>
                    </div>
                  </button>

                  <button style={{
                    background: '#f8f9fa',
                    border: '2px solid #e9ecef',
                    padding: '1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>❓</span>
                      <div>
                        <div style={{ fontWeight: 'bold', color: '#333' }}>FAQ</div>
                        <div style={{ color: '#666', fontSize: '0.8rem' }}>Find answers to common questions</div>
                      </div>
                    </div>
                  </button>

                  <button style={{
                    background: '#f8f9fa',
                    border: '2px solid #e9ecef',
                    padding: '1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>📖</span>
                      <div>
                        <div style={{ fontWeight: 'bold', color: '#333' }}>User Guide</div>
                        <div style={{ color: '#666', fontSize: '0.8rem' }}>Learn how to use the platform</div>
                      </div>
                    </div>
                  </button>

                  <button style={{
                    background: '#f8f9fa',
                    border: '2px solid #e9ecef',
                    padding: '1rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '1.5rem', marginRight: '0.75rem' }}>💬</span>
                      <div>
                        <div style={{ fontWeight: 'bold', color: '#333' }}>Community Forum</div>
                        <div style={{ color: '#666', fontSize: '0.8rem' }}>Connect with other donors</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* App Version & Legal */}
              <div style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid #e9ecef',
                textAlign: 'center'
              }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '2rem', 
                  flexWrap: 'wrap',
                  marginBottom: '1rem'
                }}>
                  <a href="#" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>
                    Terms of Service
                  </a>
                  <a href="#" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>
                    Privacy Policy
                  </a>
                  <a href="#" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>
                    Cookie Policy
                  </a>
                </div>
                <div style={{ color: '#999', fontSize: '0.8rem' }}>
                  Need O FOOD v2.1.0 • © 2025 Need O FOOD. All rights reserved.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom padding */}
      <div style={{ height: '2rem' }}></div>
    </div>
  );
};

export default Profile;
