import React from 'react'
import { Footer } from '../../components/Footer/Footer'
import { Navbar } from '../../components/Navbar/Navbar'
import { Users, Award, Target, Heart, CheckCircle, Star } from "lucide-react"

export const About = () => {
   return (
    <div className="min-vh-100">
      <Navbar />

      <section className="py-5 bg-light">
        <div className="container text-center py-4">
          <h1 className="font-heading fw-bold display-4 mb-4">About CareerPath</h1>
          <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "48rem", lineHeight: "1.6" }}>
            Empowering students and families to make informed career decisions through expert guidance, comprehensive
            resources, and personalized support since 2014.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <h2 className="font-heading fw-bold display-6 mb-4">Our Mission</h2>
              <p className="text-muted mb-4" style={{ lineHeight: "1.6" }}>
                At CareerPath, we believe every student deserves access to quality career guidance. Our mission is to
                bridge the gap between academic potential and career success by providing comprehensive, personalized,
                and accessible career counseling services.
              </p>
              <p className="text-muted mb-4" style={{ lineHeight: "1.6" }}>
                We combine years of industry experience with cutting-edge technology to deliver insights that help
                students make informed decisions about their academic and professional futures.
              </p>
              <div className="row g-3">
                {[
                  "Expert Career Counselors",
                  "Data-Driven Insights",
                  "Personalized Guidance",
                  "Continuous Support",
                ].map((feature, index) => (
                  <div key={index} className="col-6">
                    <CheckCircle size={16} className="text-success me-2" />
                    <small className="text-muted">{feature}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="row g-4">
                {[
                  { number: "10,000+", label: "Students Guided" },
                  { number: "500+", label: "Partner Colleges" },
                  { number: "95%", label: "Success Rate" },
                  { number: "50+", label: "Expert Counselors" },
                ].map((stat, index) => (
                  <div key={index} className="col-6">
                    <div className="card text-center border-0 shadow-sm">
                      <div className="card-body p-4">
                        <div className="font-heading fw-bold text-primary-green display-6">{stat.number}</div>
                        <div className="text-muted">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="font-heading fw-bold display-6 mb-3">Our Core Values</h2>
              <p className="fs-5 text-muted">The principles that guide everything we do</p>
            </div>
          </div>
          <div className="row g-4">
            {[
              {
                icon: Target,
                title: "Excellence",
                description:
                  "We strive for excellence in every interaction, ensuring the highest quality of guidance and support for our students.",
              },
              {
                icon: Heart,
                title: "Empathy",
                description:
                  "We understand the challenges students face and approach every situation with compassion and understanding.",
              },
              {
                icon: Users,
                title: "Collaboration",
                description:
                  "We work closely with students, parents, and educational institutions to create comprehensive support systems.",
              },
              {
                icon: Award,
                title: "Integrity",
                description:
                  "We maintain the highest ethical standards and provide honest, transparent guidance in all our interactions.",
              },
            ].map((value, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-3">
                <div className="card text-center h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="mb-3">
                      <value.icon size={48} className="text-primary-green" />
                    </div>
                    <h5 className="card-title font-heading fw-semibold">{value.title}</h5>
                    <p className="card-text text-muted">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center mb-5">
              <h2 className="font-heading fw-bold display-6 mb-3">Success Stories</h2>
              <p className="fs-5 text-muted">Real achievements from our students</p>
            </div>
          </div>
          <div className="row g-4">
            {[
              {
                name: "Arjun Sharma",
                achievement: "IIT Delhi - Computer Science",
                story:
                  "CareerPath helped me identify my strengths and guided me through the JEE preparation journey. Their personalized approach made all the difference.",
                rating: 5,
              },
              {
                name: "Priya Patel",
                achievement: "AIIMS Delhi - MBBS",
                story:
                  "The counseling sessions helped me stay focused during NEET preparation. The emotional support was invaluable during stressful times.",
                rating: 5,
              },
              {
                name: "Rahul Kumar",
                achievement: "IIM Bangalore - MBA",
                story:
                  "From college selection to CAT preparation, CareerPath was with me every step of the way. Couldn't have done it without their guidance.",
                rating: 5,
              },
            ].map((story, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="mb-3">
                      {[...Array(story.rating)].map((_, i) => (
                        <Star key={i} size={16} className="text-warning" fill="currentColor" />
                      ))}
                    </div>
                    <p className="text-muted mb-4" style={{ lineHeight: "1.6" }}>
                      "{story.story}"
                    </p>
                    <div>
                      <div className="font-heading fw-semibold">{story.name}</div>
                      <div className="small text-primary-green">{story.achievement}</div>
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
            <div className="col-12 text-center">
              <h2 className="font-heading fw-bold display-6 mb-4">Join Our Success Story</h2>
              <p className="fs-5 text-muted mb-4">
                Ready to take the next step in your academic journey? Let's work together to achieve your goals.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                <a href="/counseling" className="btn btn-primary btn-lg px-4 py-1 text-decoration-none">
                  Start Your Journey
                </a>
                <a href="/services" className="btn btn-outline-primary btn-lg px-4 py-1 text-decoration-none">
                  Explore Services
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
