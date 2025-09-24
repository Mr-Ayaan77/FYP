import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: ''
  });
  const [showChatbot, setShowChatbot] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: 'general', message: '' });
  };

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const faqs = [
    {
      question: "How does Need O FOOD work?",
      answer: "We connect restaurants and individuals who have excess food with local organizations and people in need. Donors post available food, and we coordinate pickup and delivery through our volunteer network."
    },
    {
      question: "Is the service free?",
      answer: "Yes! Need O FOOD is completely free for both donors and recipients. We're a non-profit organization dedicated to reducing food waste and fighting hunger."
    },
    {
      question: "How do I become a volunteer?",
      answer: "You can sign up as a volunteer through our platform. We need people for food pickup, delivery, sorting, and administrative tasks. We provide training and support for all volunteers."
    },
    {
      question: "What types of food can be donated?",
      answer: "We accept fresh prepared meals, packaged foods, produce, and baked goods that are safe for consumption. All food must meet health and safety standards."
    },
    {
      question: "How do you ensure food safety?",
      answer: "We follow strict food safety guidelines, including proper storage temperatures, packaging requirements, and time limits from preparation to delivery."
    }
  ];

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
            Get In Touch
          </h1>
          <p style={{
            fontSize: '1.3rem',
            lineHeight: '1.6',
            opacity: '0.9'
          }}>
            Have questions? Want to get involved? We'd love to hear from you!
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section style={{ padding: '4rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
            marginBottom: '4rem'
          }}>
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: '#06C167',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: 'white'
              }}>
                📧
              </div>
              <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>Email Us</h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>Get in touch via email</p>
              <a href="mailto:info@needofood.com" style={{
                color: '#06C167',
                textDecoration: 'none',
                fontWeight: 'bold'
              }}>
                info@needofood.com
              </a>
            </div>

            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: '#06C167',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: 'white'
              }}>
                📞
              </div>
              <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>Call Us</h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>Speak with our team</p>
              <a href="tel:+1234567890" style={{
                color: '#06C167',
                textDecoration: 'none',
                fontWeight: 'bold'
              }}>
                +1 (234) 567-8900
              </a>
            </div>

            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: '#06C167',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: 'white'
              }}>
                💬
              </div>
              <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>Live Chat</h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>Chat with us in real-time</p>
              <button
                onClick={() => setShowChatbot(true)}
                style={{
                  background: '#06C167',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Start Chat
              </button>
            </div>

            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              textAlign: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.3s ease'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: '#06C167',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: 'white'
              }}>
                📍
              </div>
              <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>Visit Us</h3>
              <p style={{ color: '#666', marginBottom: '1rem' }}>Our office location</p>
              <p style={{
                color: '#06C167',
                fontWeight: 'bold',
                fontSize: '0.9rem'
              }}>
                123 Community St.<br />
                Downtown, NY 10001
              </p>
            </div>
          </div>

          {/* Contact Form and FAQ */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '3rem'
          }}>
            {/* Contact Form */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{
                color: '#333',
                marginBottom: '1.5rem',
                fontSize: '1.8rem'
              }}>
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={{
                      padding: '0.75rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s ease'
                    }}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    style={{
                      padding: '0.75rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s ease'
                    }}
                  />
                </div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1rem'
                }}>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={handleInputChange}
                    style={{
                      padding: '0.75rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s ease'
                    }}
                  />
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    style={{
                      padding: '0.75rem',
                      border: '2px solid #e9ecef',
                      borderRadius: '8px',
                      fontSize: '1rem',
                      transition: 'border-color 0.3s ease',
                      background: 'white'
                    }}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="partner">Partnership</option>
                    <option value="donation">Food Donation</option>
                    <option value="support">Technical Support</option>
                  </select>
                </div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid #e9ecef',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    marginBottom: '1.5rem',
                    resize: 'vertical',
                    transition: 'border-color 0.3s ease'
                  }}
                ></textarea>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    background: '#06C167',
                    color: 'white',
                    border: 'none',
                    padding: '1rem',
                    borderRadius: '8px',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'background-color 0.3s ease'
                  }}
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* FAQ Section */}
            <div style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '15px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h2 style={{
                color: '#333',
                marginBottom: '1.5rem',
                fontSize: '1.8rem'
              }}>
                Frequently Asked Questions
              </h2>
              <div>
                {faqs.map((faq, index) => (
                  <div key={index} style={{
                    marginBottom: '1rem',
                    border: '1px solid #e9ecef',
                    borderRadius: '8px'
                  }}>
                    <button
                      onClick={() => toggleAccordion(index)}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: activeAccordion === index ? '#f8f9fa' : 'white',
                        border: 'none',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        color: '#333',
                        borderRadius: '8px'
                      }}
                    >
                      {faq.question}
                      <span style={{
                        transform: activeAccordion === index ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease'
                      }}>
                        ▼
                      </span>
                    </button>
                    {activeAccordion === index && (
                      <div style={{
                        padding: '1rem',
                        borderTop: '1px solid #e9ecef',
                        color: '#666',
                        lineHeight: '1.6'
                      }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chatbot Modal */}
      {showChatbot && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '15px',
            width: '90%',
            maxWidth: '400px',
            height: '600px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Chat Header */}
            <div style={{
              background: '#06C167',
              color: 'white',
              padding: '1rem',
              borderRadius: '15px 15px 0 0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h3 style={{ margin: 0 }}>Need O FOOD Support</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', opacity: '0.9' }}>We're here to help!</p>
              </div>
              <button
                onClick={() => setShowChatbot(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'white',
                  fontSize: '1.5rem',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            {/* Chat Messages */}
            <div style={{
              flex: 1,
              padding: '1rem',
              overflowY: 'auto'
            }}>
              <div style={{
                background: '#f8f9fa',
                padding: '1rem',
                borderRadius: '10px',
                marginBottom: '1rem'
              }}>
                <p style={{ margin: 0, color: '#333' }}>
                  Hi! I'm here to help you with any questions about Need O FOOD. 
                  What would you like to know?
                </p>
              </div>

              {/* Quick Options */}
              <div style={{
                display: 'grid',
                gap: '0.5rem'
              }}>
                {[
                  'How do I donate food?',
                  'How do I volunteer?',
                  'Where do you deliver?',
                  'Is the service free?'
                ].map((option, index) => (
                  <button key={index} style={{
                    background: 'white',
                    border: '2px solid #06C167',
                    color: '#06C167',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s ease'
                  }}>
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Input */}
            <div style={{
              padding: '1rem',
              borderTop: '1px solid #e9ecef',
              display: 'flex',
              gap: '0.5rem'
            }}>
              <input
                type="text"
                placeholder="Type your message..."
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  border: '2px solid #e9ecef',
                  borderRadius: '8px',
                  fontSize: '1rem'
                }}
              />
              <button style={{
                background: '#06C167',
                color: 'white',
                border: 'none',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                cursor: 'pointer'
              }}>
                Send
              </button>
            </div>
          </div>
        </div>
      )}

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
            Ready to Make a Difference?
          </h2>
          <p style={{
            fontSize: '1.2rem',
            marginBottom: '2rem',
            opacity: '0.9'
          }}>
            Join thousands of people who are already making an impact in their communities.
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
              Start Donating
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
              Become a Volunteer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;