import React from 'react'
import { Footer } from '../../components/Footer/Footer'
import { Navbar } from '../../components/Navbar/Navbar'
import { GraduationCap, Users, BookOpen, TrendingUp, Award, Phone, CheckCircle } from "lucide-react"

export const Services = () => {
  return (
    <div className="min-vh-100">
      <Navbar />

      <section className="py-5 bg-light">
        <div className="container text-center py-4">
          <h1 className="font-heading fw-bold display-4 mb-4">Our Services</h1>
          <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "48rem", lineHeight: "1.6" }}>
            Comprehensive career guidance services designed to help students and parents make informed decisions about
            academic and professional futures.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {[
              {
                icon: GraduationCap,
                title: "College Selection Guidance",
                description:
                  "Expert assistance in finding the right college based on your preferences, budget, and career goals",
                features: [
                  "Personalized college recommendations",
                  "Admission process guidance",
                  "Scholarship information",
                  "Campus visit planning",
                ],
                price: "₹2,999",
              },
              {
                icon: Users,
                title: "One-on-One Counseling",
                description:
                  "Individual counseling sessions with certified career counselors for personalized guidance",
                features: [
                  "60-minute consultation",
                  "Career assessment tests",
                  "Personalized action plan",
                  "Follow-up support",
                ],
                price: "₹1,999",
              },
              {
                icon: BookOpen,
                title: "Exam Preparation Strategy",
                description: "Comprehensive guidance for competitive exam preparation and coaching center selection",
                features: [
                  "Exam selection guidance",
                  "Study plan creation",
                  "Coaching center recommendations",
                  "Progress tracking",
                ],
                price: "₹1,499",
              },
              {
                icon: TrendingUp,
                title: "Career Path Planning",
                description: "Long-term career planning with industry insights and future opportunities analysis",
                features: [
                  "Industry trend analysis",
                  "Skill gap identification",
                  "Career roadmap creation",
                  "Professional networking tips",
                ],
                price: "₹3,499",
              },
              {
                icon: Award,
                title: "Scholarship Assistance",
                description: "Complete support for finding and applying to various scholarship programs",
                features: [
                  "Scholarship database access",
                  "Application assistance",
                  "Essay writing support",
                  "Interview preparation",
                ],
                price: "₹999",
              },
              {
                icon: Phone,
                title: "24/7 Support Package",
                description: "Round-the-clock support for urgent queries and continuous guidance throughout the year",
                features: ["WhatsApp support", "Email assistance", "Emergency consultations", "Priority booking"],
                price: "₹4,999",
              },
            ].map((service, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm">
                  <div className="card-body p-4">
                    <div className="text-center mb-4">
                      <service.icon size={48} className="text-primary-green mb-3" />
                      <h5 className="card-title font-heading fw-semibold">{service.title}</h5>
                      <p className="card-text text-muted">{service.description}</p>
                    </div>

                    <ul className="list-unstyled mb-4">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="mb-2">
                          <CheckCircle size={16} className="text-success me-2" />
                          <small>{feature}</small>
                        </li>
                      ))}
                    </ul>

                    <div className="text-center">
                      <div className="font-heading fw-bold text-primary fs-4 mb-3">{service.price}</div>
                      <button className="btn btn-primary w-100">Choose This Service</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-8 mx-auto text-center">
              <h2 className="font-heading fw-bold display-6 mb-4">Why Choose CareerPath?</h2>
              <div className="row g-4 mt-4">
                {[
                  { number: "500+", label: "Students Counseled Monthly" },
                  { number: "95%", label: "Success Rate" },
                  { number: "10+", label: "Years of Experience" },
                  { number: "24/7", label: "Support Available" },
                ].map((stat, index) => (
                  <div key={index} className="col-6 col-md-3">
                    <div className="font-heading fw-bold text-primary display-6">{stat.number}</div>
                    <div className="text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <h2 className="font-heading fw-bold display-6 mb-4">Ready to Get Started?</h2>
              <p className="fs-5 text-muted mb-4">
                Book a free consultation to discuss your needs and find the perfect service package.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                <a href="/counseling" className="btn btn-primary btn-lg px-4 py-1 text-decoration-none">
                  Book Free Consultation
                </a>
                <a href="/college-finder" className="btn btn-outline-primary py-1 btn-lg px-4 text-decoration-none">
                  Start College Search
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
