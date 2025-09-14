import React, { useState } from 'react'
import { CheckCircle, Clock, Users, Award, Phone, Mail, Calendar } from "lucide-react"
import { Navbar } from '../../components/Navbar/Navbar'
import { Footer } from '../../components/Footer/Footer'


export const Counseling = () => {
   const [formData, setFormData] = useState({
    name: "",
    phone: "",
    purpose: "",
    details: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const counselingPurposes = [
    "College Selection Guidance",
    "Career Path Planning",
    "Course Selection Help",
    "Scholarship Information",
    "Exam Preparation Strategy",
    "Study Abroad Counseling",
    "General Academic Guidance",
  ]

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setShowSuccess(true)
      setFormData({ name: "", phone: "", purpose: "", details: "" })
      setTimeout(() => setShowSuccess(false), 5000)
    } catch (error) {
      alert("Submission failed. Please try again later.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-vh-100">
      <Navbar />

      <section className="py-5 bg-light">
        <div className="container text-center py-4">
          <h1 className="font-heading fw-bold display-4 mb-4">Expert Career Counseling</h1>
          <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "48rem", lineHeight: "1.6" }}>
            Get personalized guidance from experienced counselors to make informed decisions about your academic and
            career journey.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 mb-5">
            {[
              {
                icon: Users,
                title: "Expert Counselors",
                description: "Certified professionals with 10+ years experience",
              },
              {
                icon: Clock,
                title: "Quick Response",
                description: "Get connected within 24 hours of your request",
              },
              {
                icon: Award,
                title: "Proven Success",
                description: "95% of our students achieve their academic goals",
              },
              {
                icon: CheckCircle,
                title: "Personalized Approach",
                description: "Tailored guidance based on your unique profile",
              },
            ].map((benefit, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <div className="card text-center h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="mb-3">
                      <benefit.icon size={48} className="text-primary" />
                    </div>
                    <h5 className="card-title font-heading fw-semibold">{benefit.title}</h5>
                    <p className="card-text text-muted">{benefit.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-5">
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm">
                <div className="card-header">
                  <h3 className="card-title font-heading h4 mb-2">Request Counseling Session</h3>
                  <p className="card-text text-muted mb-0">
                    Fill out the form below and our expert counselor will contact you soon
                  </p>
                </div>
                <div className="card-body">
                  {showSuccess && (
                    <div className="alert alert-success mb-4" role="alert">
                      <strong>Request Submitted Successfully!</strong> Our counselor will contact you within 24 hours.
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label fw-medium">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="phone" className="form-label fw-medium">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        className="form-control"
                        id="phone"
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="purpose" className="form-label fw-medium">
                        Counseling Purpose *
                      </label>
                      <select
                        className="form-select"
                        id="purpose"
                        value={formData.purpose}
                        onChange={(e) => handleInputChange("purpose", e.target.value)}
                        required
                      >
                        <option value="">Select counseling purpose</option>
                        {counselingPurposes.map((purpose) => (
                          <option key={purpose} value={purpose}>
                            {purpose}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-4">
                      <label htmlFor="details" className="form-label fw-medium">
                        Additional Details
                      </label>
                      <textarea
                        className="form-control"
                        id="details"
                        rows={4}
                        placeholder="Tell us more about your specific needs or questions..."
                        value={formData.details}
                        onChange={(e) => handleInputChange("details", e.target.value)}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting || !formData.name || !formData.phone || !formData.purpose}
                      className="btn btn-primary w-100"
                    >
                      {isSubmitting ? "Submitting..." : "Request Counseling Session"}
                    </button>
                  </form>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="card mb-4 shadow-sm">
                <div className="card-header">
                  <h4 className="card-title font-heading mb-2">Direct Contact</h4>
                  <p className="card-text text-muted mb-0">
                    Prefer to speak directly? Reach out to us using the options below
                  </p>
                </div>
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <Phone size={20} className="text-primary-green me-3" />
                    <div>
                      <p className="fw-medium mb-1">Phone</p>
                      <p className="small text-muted mb-0">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <Mail size={20} className="text-primary-green me-3" />
                    <div>
                      <p className="fw-medium mb-1">Email</p>
                      <p className="small text-muted mb-0">counseling@careerpath.com</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <Calendar size={20} className="text-primary-green me-3" />
                    <div>
                      <p className="fw-medium mb-1">Office Hours</p>
                      <p className="small text-muted mb-0">Mon-Fri: 9AM-6PM, Sat: 10AM-4PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="card shadow-sm"
                style={{ backgroundColor: "rgba(5, 150, 105, 0.05)", borderColor: "rgba(5, 150, 105, 0.2)" }}
              >
                <div
                  className="card-header"
                  style={{ backgroundColor: "transparent", borderColor: "rgba(5, 150, 105, 0.2)" }}
                >
                  <h4 className="card-title font-heading text-primary-green">Free Initial Consultation</h4>
                </div>
                <div className="card-body">
                  <p className="text-muted mb-4" style={{ lineHeight: "1.6" }}>
                    Get a 30-minute free consultation to discuss your academic goals and understand how we can help you
                    achieve them.
                  </p>
                  <button className="btn btn-primary w">Book Free Consultation</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
