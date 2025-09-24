import React, { useState } from 'react';

const DonateForm = () => {
  const [formData, setFormData] = useState({
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    organizationType: 'restaurant',
    foodType: '',
    quantity: '',
    description: '',
    expiryDate: '',
    expiryTime: '',
    pickupAddress: '',
    city: '',
    zipCode: '',
    specialInstructions: '',
    contactPreference: 'email'
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
  };

  if (isSubmitted) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <div style={{
          background: 'white',
          padding: '3rem',
          borderRadius: '20px',
          textAlign: 'center',
          maxWidth: '500px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: '#06C167',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 2rem',
            fontSize: '2rem'
          }}>
            ✅
          </div>
          <h1 style={{ color: '#06C167', marginBottom: '1rem' }}>Thank You!</h1>
          <p style={{ color: '#666', marginBottom: '2rem', lineHeight: '1.6' }}>
            Your food donation has been successfully submitted! Our team will contact you shortly 
            to arrange pickup. Together, we're making a difference in our community.
          </p>
          <button 
            onClick={() => {
              setIsSubmitted(false);
              setCurrentStep(1);
              setFormData({
                donorName: '', donorEmail: '', donorPhone: '', organizationType: 'restaurant',
                foodType: '', quantity: '', description: '', expiryDate: '', expiryTime: '',
                pickupAddress: '', city: '', zipCode: '', specialInstructions: '', contactPreference: 'email'
              });
            }}
            style={{
              background: '#06C167',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '10px',
              cursor: 'pointer',
              fontSize: '1.1rem',
              fontWeight: 'bold'
            }}
          >
            Donate Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif',
      padding: '2rem 1rem'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '15px 15px 0 0',
          textAlign: 'center',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{
            color: '#333',
            fontSize: '2.5rem',
            marginBottom: '0.5rem'
          }}>
            Donate Food
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            Help us reduce food waste and feed those in need
          </p>
        </div>

        {/* Progress Bar */}
        <div style={{
          background: 'white',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          {[1, 2, 3, 4].map((step) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: currentStep >= step ? '#06C167' : '#e9ecef',
                color: currentStep >= step ? 'white' : '#666',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                transition: 'all 0.3s ease'
              }}>
                {step}
              </div>
              {step < 4 && (
                <div style={{
                  width: '50px',
                  height: '2px',
                  background: currentStep > step ? '#06C167' : '#e9ecef',
                  transition: 'all 0.3s ease'
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Form Container */}
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '0 0 15px 15px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <form onSubmit={handleSubmit}>
            {/* Step 1: Donor Information */}
            {currentStep === 1 && (
              <div>
                <h2 style={{ color: '#333', marginBottom: '2rem' }}>Donor Information</h2>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="donorName"
                      value={formData.donorName}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="donorEmail"
                      value={formData.donorEmail}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="donorPhone"
                      value={formData.donorPhone}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Organization Type *
                    </label>
                    <select
                      name="organizationType"
                      value={formData.organizationType}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem',
                        background: 'white'
                      }}
                    >
                      <option value="restaurant">Restaurant</option>
                      <option value="grocery">Grocery Store</option>
                      <option value="bakery">Bakery</option>
                      <option value="catering">Catering Company</option>
                      <option value="individual">Individual</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                    Preferred Contact Method
                  </label>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name="contactPreference"
                        value="email"
                        checked={formData.contactPreference === 'email'}
                        onChange={handleInputChange}
                        style={{ marginRight: '0.5rem' }}
                      />
                      Email
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name="contactPreference"
                        value="phone"
                        checked={formData.contactPreference === 'phone'}
                        onChange={handleInputChange}
                        style={{ marginRight: '0.5rem' }}
                      />
                      Phone
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                      <input
                        type="radio"
                        name="contactPreference"
                        value="both"
                        checked={formData.contactPreference === 'both'}
                        onChange={handleInputChange}
                        style={{ marginRight: '0.5rem' }}
                      />
                      Both
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Food Details */}
            {currentStep === 2 && (
              <div>
                <h2 style={{ color: '#333', marginBottom: '2rem' }}>Food Details</h2>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Type of Food *
                    </label>
                    <input
                      type="text"
                      name="foodType"
                      placeholder="e.g., Fresh meals, Baked goods, Produce"
                      value={formData.foodType}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Estimated Quantity *
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      placeholder="e.g., 20 meals, 5 kg, 10 loaves"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                    Food Description *
                  </label>
                  <textarea
                    name="description"
                    placeholder="Please describe the food items, ingredients, and any special notes..."
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Best Before Date *
                    </label>
                    <input
                      type="date"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      Best Before Time
                    </label>
                    <input
                      type="time"
                      name="expiryTime"
                      value={formData.expiryTime}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Pickup Location */}
            {currentStep === 3 && (
              <div>
                <h2 style={{ color: '#333', marginBottom: '2rem' }}>Pickup Location</h2>
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                    Pickup Address *
                  </label>
                  <input
                    type="text"
                    name="pickupAddress"
                    placeholder="Street address"
                    value={formData.pickupAddress}
                    onChange={handleInputChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem'
                    }}
                  />
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                      ZIP Code *
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '2px solid #e9ecef',
                        borderRadius: '8px',
                        fontSize: '1rem'
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#333', fontWeight: 'bold' }}>
                    Special Pickup Instructions
                  </label>
                  <textarea
                    name="specialInstructions"
                    placeholder="Any special instructions for pickup (e.g., parking, entrance, contact person)..."
                    value={formData.specialInstructions}
                    onChange={handleInputChange}
                    rows="3"
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {/* Map placeholder */}
                <div style={{
                  background: '#f8f9fa',
                  height: '200px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #e9ecef'
                }}>
                  <div style={{ textAlign: 'center', color: '#666' }}>
                    <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🗺️</div>
                    <p>Map integration coming soon</p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review and Submit */}
            {currentStep === 4 && (
              <div>
                <h2 style={{ color: '#333', marginBottom: '2rem' }}>Review Your Donation</h2>
                <div style={{
                  background: '#f8f9fa',
                  padding: '2rem',
                  borderRadius: '10px',
                  marginBottom: '2rem'
                }}>
                  <h3 style={{ color: '#333', marginBottom: '1rem' }}>Donor Information</h3>
                  <p><strong>Name:</strong> {formData.donorName}</p>
                  <p><strong>Email:</strong> {formData.donorEmail}</p>
                  <p><strong>Phone:</strong> {formData.donorPhone}</p>
                  <p><strong>Organization:</strong> {formData.organizationType}</p>

                  <h3 style={{ color: '#333', marginBottom: '1rem', marginTop: '2rem' }}>Food Details</h3>
                  <p><strong>Food Type:</strong> {formData.foodType}</p>
                  <p><strong>Quantity:</strong> {formData.quantity}</p>
                  <p><strong>Description:</strong> {formData.description}</p>
                  <p><strong>Best Before:</strong> {formData.expiryDate} {formData.expiryTime && `at ${formData.expiryTime}`}</p>

                  <h3 style={{ color: '#333', marginBottom: '1rem', marginTop: '2rem' }}>Pickup Location</h3>
                  <p><strong>Address:</strong> {formData.pickupAddress}</p>
                  <p><strong>City:</strong> {formData.city}</p>
                  <p><strong>ZIP Code:</strong> {formData.zipCode}</p>
                  {formData.specialInstructions && (
                    <p><strong>Special Instructions:</strong> {formData.specialInstructions}</p>
                  )}
                </div>

                <div style={{
                  background: '#e8f5e8',
                  border: '1px solid #06C167',
                  borderRadius: '8px',
                  padding: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <p style={{ margin: 0, color: '#333' }}>
                    <strong>📋 Next Steps:</strong> After submitting, our team will contact you within 2 hours 
                    to confirm pickup details and arrange a volunteer for collection.
                  </p>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      required
                      style={{ marginRight: '0.5rem' }}
                    />
                    <span style={{ color: '#333' }}>
                      I confirm that all information provided is accurate and the food is safe for consumption
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '2rem'
            }}>
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                style={{
                  background: currentStep === 1 ? '#e9ecef' : 'transparent',
                  color: currentStep === 1 ? '#999' : '#06C167',
                  border: '2px solid',
                  borderColor: currentStep === 1 ? '#e9ecef' : '#06C167',
                  padding: '1rem 2rem',
                  borderRadius: '8px',
                  cursor: currentStep === 1 ? 'not-allowed' : 'pointer',
                  fontSize: '1rem',
                  fontWeight: 'bold'
                }}
              >
                Previous
              </button>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  style={{
                    background: '#06C167',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold'
                  }}
                >
                  Next Step
                </button>
              ) : (
                <button
                  type="submit"
                  style={{
                    background: '#06C167',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 2rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold'
                  }}
                >
                  Submit Donation
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DonateForm;