import React, { useState } from 'react'
import { Footer } from '../../components/Footer/Footer'
import { Navbar } from '../../components/Navbar/Navbar'
import { BookOpen, Clock, Users, Trophy, ExternalLink, Filter } from "lucide-react"

export const Exams = () => {
  const [selectedDomain, setSelectedDomain] = useState("all")

  const domains = [
    { id: "all", name: "All Domains" },
    { id: "engineering", name: "Engineering" },
    { id: "medical", name: "Medical" },
    { id: "management", name: "Management" },
    { id: "law", name: "Law" },
    { id: "design", name: "Design" },
    { id: "agriculture", name: "Agriculture" },
  ]

  const exams = [
    {
      name: "JEE Main",
      domain: "engineering",
      description: "Joint Entrance Examination for engineering admissions",
      eligibility: "12th pass with PCM",
      examDate: "January & April",
      difficulty: "High",
      colleges: "NITs, IIITs, CFTIs",
      pattern: "Multiple Choice Questions",
      duration: "3 hours",
    },
    {
      name: "JEE Advanced",
      domain: "engineering",
      description: "Advanced level exam for IIT admissions",
      eligibility: "JEE Main qualified",
      examDate: "May",
      difficulty: "Very High",
      colleges: "IITs",
      pattern: "Multiple Choice & Numerical",
      duration: "3 hours",
    },
    {
      name: "NEET UG",
      domain: "medical",
      description: "National Eligibility cum Entrance Test for medical courses",
      eligibility: "12th pass with PCB",
      examDate: "May",
      difficulty: "High",
      colleges: "Medical & Dental Colleges",
      pattern: "Multiple Choice Questions",
      duration: "3 hours 20 minutes",
    },
    {
      name: "CAT",
      domain: "management",
      description: "Common Admission Test for MBA programs",
      eligibility: "Bachelor's degree",
      examDate: "November",
      difficulty: "High",
      colleges: "IIMs, Top B-Schools",
      pattern: "Multiple Choice & TITA",
      duration: "2 hours",
    },
    {
      name: "CLAT",
      domain: "law",
      description: "Common Law Admission Test",
      eligibility: "12th pass",
      examDate: "December",
      difficulty: "Medium",
      colleges: "National Law Universities",
      pattern: "Multiple Choice Questions",
      duration: "2 hours",
    },
    {
      name: "NIFT",
      domain: "design",
      description: "National Institute of Fashion Technology entrance",
      eligibility: "12th pass",
      examDate: "February",
      difficulty: "Medium",
      colleges: "NIFT Campuses",
      pattern: "Creative & Written Test",
      duration: "3 hours",
    },
    {
      name: "ICAR AIEEA",
      domain: "agriculture",
      description: "All India Entrance Examination for Agriculture",
      eligibility: "12th pass with PCB/PCM",
      examDate: "August",
      difficulty: "Medium",
      colleges: "Agricultural Universities",
      pattern: "Multiple Choice Questions",
      duration: "2.5 hours",
    },
  ]

  const filteredExams = selectedDomain === "all" ? exams : exams.filter((exam) => exam.domain === selectedDomain)

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Very High":
        return "danger"
      case "High":
        return "warning"
      case "Medium":
        return "success"
      default:
        return "primary"
    }
  }

  return (
    <div className="min-vh-100">
      <Navbar />

      {/* Header Section */}
      <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container text-center">
          <h1 className="font-space-grotesk fw-bold display-4 mb-4 text-balance">Competitive Exams Guide</h1>
          <p
            className="font-dm-sans fs-5 text-muted mx-auto text-pretty"
            style={{ maxWidth: "48rem", lineHeight: "1.6" }}
          >
            Comprehensive information about major competitive exams across different domains to help you prepare
            effectively for your dream career.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center g-4">
            {[
              { icon: BookOpen, number: "50+", label: "Exams Covered" },
              { icon: Users, number: "10,000+", label: "Students Guided" },
              { icon: Trophy, number: "95%", label: "Success Rate" },
              { icon: Clock, number: "24/7", label: "Study Support" },
            ].map((stat, index) => (
              <div key={index} className="col-6 col-md-3">
                <div className="icon-wrapper mb-3">
                  <stat.icon size={32} style={{ color: "var(--primary-color)" }} />
                </div>
                <div className="font-space-grotesk fw-bold text-primary-custom" style={{ fontSize: "2.5rem" }}>
                  {stat.number}
                </div>
                <div className="font-dm-sans text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Filter & Exams Section */}
      <section className="py-5" style={{ backgroundColor: "#f8f9fa" }}>
        <div className="container">
          {/* Domain Filter */}
          <div className="row mb-5">
            <div className="col-12">
              <div className="d-flex align-items-center mb-3">
                <Filter size={20} style={{ color: "var(--primary-color)" }} className="me-2" />
                <h3 className="font-space-grotesk fw-semibold mb-0">Filter by Domain</h3>
              </div>
              <div className="d-flex flex-wrap gap-2">
                {domains.map((domain) => (
                  <button
                    key={domain.id}
                    onClick={() => setSelectedDomain(domain.id)}
                    className={`btn ${
                      selectedDomain === domain.id ? "btn-primary" : "btn-outline-secondary"
                    } font-dm-sans`}
                  >
                    {domain.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Exams Grid */}
          <div className="row g-4">
            {filteredExams.map((exam, index) => (
              <div key={index} className="col-12 col-md-6 col-lg-4">
                <div className="card h-100">
                  <div className="card-header d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="card-title font-space-grotesk mb-1">{exam.name}</h5>
                      <span className={`badge bg-${getDifficultyColor(exam.difficulty)} font-dm-sans`}>
                        {exam.difficulty}
                      </span>
                    </div>
                    <span className="badge bg-light text-dark font-dm-sans text-capitalize">{exam.domain}</span>
                  </div>
                  <div className="card-body">
                    <p className="card-text font-dm-sans text-muted mb-3" style={{ lineHeight: "1.5" }}>
                      {exam.description}
                    </p>

                    <div className="row g-2 mb-3">
                      <div className="col-6">
                        <small className="font-dm-sans fw-medium text-muted">Eligibility:</small>
                        <p className="font-dm-sans small mb-0">{exam.eligibility}</p>
                      </div>
                      <div className="col-6">
                        <small className="font-dm-sans fw-medium text-muted">Exam Date:</small>
                        <p className="font-dm-sans small mb-0">{exam.examDate}</p>
                      </div>
                      <div className="col-6">
                        <small className="font-dm-sans fw-medium text-muted">Duration:</small>
                        <p className="font-dm-sans small mb-0">{exam.duration}</p>
                      </div>
                      <div className="col-6">
                        <small className="font-dm-sans fw-medium text-muted">Pattern:</small>
                        <p className="font-dm-sans small mb-0">{exam.pattern}</p>
                      </div>
                    </div>

                    <div className="mb-3">
                      <small className="font-dm-sans fw-medium text-muted">Top Colleges:</small>
                      <p className="font-dm-sans small mb-0">{exam.colleges}</p>
                    </div>
                  </div>
                  <div className="card-footer bg-transparent">
                    <div className="d-flex gap-2">
                      <button className="btn btn-primary btn-sm flex-fill font-dm-sans">
                        Preparation Guide
                      </button>
                      <button className="btn btn-outline-secondary btn-sm font-dm-sans">
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredExams.length === 0 && (
            <div className="text-center py-5">
              <p className="font-dm-sans text-muted fs-5">No exams found for the selected domain.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-8 mx-auto text-center">
              <h2 className="font-space-grotesk fw-bold display-6 mb-4 text-balance">
                Need Personalized Exam Guidance?
              </h2>
              <p className="font-dm-sans fs-5 text-muted mb-4 text-pretty">
                Get expert advice on exam selection, preparation strategy, and coaching center recommendations tailored
                to your goals.
              </p>
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                <button className="btn btn-primary btn-lg px-4 py-1">Book Counseling Session</button>
                <button className="btn btn-outline-primary btn-lg px-4 py-1">Download Study Materials</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
