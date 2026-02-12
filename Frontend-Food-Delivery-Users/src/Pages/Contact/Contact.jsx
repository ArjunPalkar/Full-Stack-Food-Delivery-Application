import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './Contact.css';
import { assets } from '../../assets/assets';

export const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    agreeToTerms: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = {
    phone: '+91 1800-123-4567',
    email: 'support@foodapp.com',
    address: 'FoodApp Headquarters, Bandra West, Mumbai, Maharashtra 400050',
    workingHours: 'Monday - Sunday: 8:00 AM - 12:00 AM'
  };

  const contactMethods = [
    {
      icon: 'bi-telephone',
      title: 'Call Us',
      details: contactInfo.phone,
      description: 'Available 24/7 for urgent queries'
    },
    {
      icon: 'bi-envelope',
      title: 'Email Us',
      details: contactInfo.email,
      description: 'Response within 4-6 hours'
    },
    {
      icon: 'bi-geo-alt',
      title: 'Visit Us',
      details: 'Mumbai, Maharashtra',
      description: contactInfo.address
    },
    {
      icon: 'bi-clock',
      title: 'Working Hours',
      details: '8 AM - 12 AM',
      description: contactInfo.workingHours
    }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!formData.agreeToTerms) {
      toast.error('Please agree to the terms and conditions');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        agreeToTerms: false
      });
    } catch (error) {
  console.error("Contact Form Error:", error);
  toast.error("Failed to send message. Try again!");
}
finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickQuery = (queryType) => {
    const queries = {
      delivery: 'Delivery related query',
      order: 'Order status or tracking',
      payment: 'Payment or refund issue',
      account: 'Account or login issue',
      restaurant: 'Restaurant partnership',
      feedback: 'Feedback or suggestion'
    };

    setFormData(prev => ({
      ...prev,
      subject: queries[queryType]
    }));
    toast.info(`Selected "${queries[queryType]}" as subject`);
  };

  return (
    <div className="contact-page">
     
   {/* Contact Form */}
      <section className="contact-form-section py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="contact-form-wrapper p-4 p-md-5">
                <div className="row">
                  <div className="col-lg-8">
                    <h2 className="mb-4">Send Us a Message</h2>
                    <p className="text-muted mb-4">
                      Fill out the form below and our team will get back to you as soon as possible.
                    </p>
                    
                    <form onSubmit={handleSubmit}>
                      <div className="row g-3">
                        {/* First Name */}
                        <div className="col-md-6">
                          <label className="form-label">
                            First Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            className="form-control custom-input"
                            placeholder="Enter your first name"
                            value={formData.firstName}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        {/* Last Name */}
                        <div className="col-md-6">
                          <label className="form-label">
                            Last Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            className="form-control custom-input"
                            placeholder="Enter your last name"
                            value={formData.lastName}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        {/* Email */}
                        <div className="col-md-6">
                          <label className="form-label">
                            Email Address <span className="text-danger">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            className="form-control custom-input"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>

                        {/* Phone */}
                        <div className="col-md-6">
                          <label className="form-label">
                            Phone Number (Optional)
                          </label>
                          <div className="input-group">
                            <span className="input-group-text">+91</span>
                            <input
                              type="tel"
                              name="phone"
                              className="form-control custom-input"
                              placeholder="Enter your phone number"
                              value={formData.phone}
                              onChange={handleChange}
                            />
                          </div>
                        </div>

                        {/* Subject */}
                        <div className="col-12">
                          <label className="form-label">
                            Subject
                          </label>
                          <input
                            type="text"
                            name="subject"
                            className="form-control custom-input"
                            placeholder="What is this regarding?"
                            value={formData.subject}
                            onChange={handleChange}
                          />
                        </div>

                        {/* Message */}
                        <div className="col-12">
                          <label className="form-label">
                            Message <span className="text-danger">*</span>
                          </label>
                          <textarea
                            name="message"
                            className="form-control custom-input"
                            rows="6"
                            placeholder="Please describe your query in detail..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                          ></textarea>
                        </div>

                        {/* Terms */}
                        <div className="col-12">
                          <div className="form-check">
                            <input
                              type="checkbox"
                              id="agreeToTerms"
                              name="agreeToTerms"
                              className="form-check-input"
                              checked={formData.agreeToTerms}
                              onChange={handleChange}
                              required
                            />
                            <label htmlFor="agreeToTerms" className="form-check-label">
                              I agree to the{' '}
                              <a href="/terms" className="text-decoration-none">Terms of Service</a>
                              {' '}and{' '}
                              <a href="/privacy" className="text-decoration-none">Privacy Policy</a>
                            </label>
                          </div>
                        </div>

                        {/* Submit Button */}
                        <div className="col-12">
                          <button
                            type="submit"
                            className="btn btn-primary btn-send w-100 py-3"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Sending...
                              </>
                            ) : (
                              <>
                                <i className="bi bi-send me-2"></i>
                                Send Message
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>

                  {/* Contact Info Sidebar */}
                  <div className="col-lg-4">
                    <div className="contact-info-sidebar p-4 mt-5 mt-lg-0">
                      <h5 className="mb-4">Contact Information</h5>
                      
                      <div className="info-item mb-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-geo-alt text-primary fs-5 me-3"></i>
                          <div>
                            <h6>Our Location</h6>
                            <p className="mb-0 text-muted">{contactInfo.address}</p>
                          </div>
                        </div>
                      </div>

                      <div className="info-item mb-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-telephone text-primary fs-5 me-3"></i>
                          <div>
                            <h6>Phone Number</h6>
                            <p className="mb-0 text-muted">{contactInfo.phone}</p>
                          </div>
                        </div>
                      </div>

                      <div className="info-item mb-4">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-envelope text-primary fs-5 me-3"></i>
                          <div>
                            <h6>Email Address</h6>
                            <p className="mb-0 text-muted">{contactInfo.email}</p>
                          </div>
                        </div>
                      </div>

                      <div className="info-item">
                        <div className="d-flex align-items-start">
                          <i className="bi bi-clock text-primary fs-5 me-3"></i>
                          <div>
                            <h6>Working Hours</h6>
                            <p className="mb-0 text-muted">{contactInfo.workingHours}</p>
                          </div>
                        </div>
                      </div>

                      {/* Social Media */}
                      <div className="social-media mt-5">
                        <h6 className="mb-3">Follow Us</h6>
                        <div className="d-flex gap-3">
                          <a href="#" className="social-icon">
                            <i className="bi bi-facebook"></i>
                          </a>
                          <a href="#" className="social-icon">
                            <i className="bi bi-twitter"></i>
                          </a>
                          <a href="#" className="social-icon">
                            <i className="bi bi-instagram"></i>
                          </a>
                          <a href="#" className="social-icon">
                            <i className="bi bi-linkedin"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
};