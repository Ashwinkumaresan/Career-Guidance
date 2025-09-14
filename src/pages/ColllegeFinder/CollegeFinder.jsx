import { useEffect, useState } from "react"
import { MapPin, DollarSign, TrendingUp, Award, Star, Users } from "lucide-react"
import { Navbar } from "../../components/Navbar/Navbar"
import { collegeData } from "../../data/college"
import { Footer } from "../../components/Footer/Footer"

export const CollegeFinder = () => {
  const [selectedCourse, setSelectedCourse] = useState("")
  const [selectedState, setSelectedState] = useState("")
  const [filteredColleges, setFilteredColleges] = useState(collegeData)
  const [promoCodes, setPromoCodes] = useState({}) // store codes by college id

  const courses = [
    "Computer Science Engineering",
    "Mechanical Engineering",
    "Electrical Engineering",
    "Civil Engineering",
    "Electronics Engineering",
    "Information Technology",
    "Business Administration",
    "Medicine (MBBS)",
    "Pharmacy",
    "Architecture",
  ]

  const states = [
    "Maharashtra",
    "Karnataka",
    "Tamil Nadu",
    "Delhi",
    "Uttar Pradesh",
    "Gujarat",
    "Rajasthan",
    "West Bengal",
    "Telangana",
    "Haryana",
  ]

  const handleSearch = () => {
    let filtered = collegeData

    if (selectedCourse) {
      filtered = filtered.filter((college) => college.courses.includes(selectedCourse))
    }

    if (selectedState) {
      filtered = filtered.filter((college) => college.state === selectedState)
    }

    setFilteredColleges(filtered)
  }

  const generatePromoCode = (collegeId, collegeName) => {
    const promoCode = `${collegeName.substring(0, 3).toUpperCase()}${Math.floor(Math.random() * 1000)}`
    setPromoCodes((prev) => ({ ...prev, [collegeId]: promoCode }))
  }

  return (
    <div className="min-vh-100">
      <Navbar/>

      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="row">
            <div className="col-12 text-center">
              <h1 className="font-heading fw-bold display-4 mb-4">Find Your Perfect College</h1>
              <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "48rem", lineHeight: "1.6" }}>
                Discover colleges that match your course preferences and location. Get exclusive promo codes for tuition
                fee discounts when you register through our platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="card shadow-sm">
            <div className="card-header">
              <h3 className="card-title font-heading mb-2">Search Colleges</h3>
              <p className="card-text text-muted mb-0">
                Select your preferred course and state to find matching colleges
              </p>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <label className="form-label fw-medium">Course</label>
                  <select
                    className="form-select"
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course} value={course}>
                        {course}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12 col-md-4">
                  <label className="form-label fw-medium">State</label>
                  <select
                    className="form-select"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                  >
                    <option value="">Select a state</option>
                    {states.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12 col-md-4 d-flex align-items-end">
                  <button onClick={handleSearch} className="btn btn-primary w-100">
                    Search Colleges
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="mb-4">
            <h2 className="font-heading fw-bold display-6 mb-2">{filteredColleges.length} Colleges Found</h2>
            <p className="text-muted">
              {selectedCourse && selectedState
                ? `Showing colleges for ${selectedCourse} in ${selectedState}`
                : selectedCourse
                  ? `Showing colleges for ${selectedCourse}`
                  : selectedState
                    ? `Showing colleges in ${selectedState}`
                    : "Showing all colleges"}
            </p>
          </div>

          <div className="row g-4">
            {filteredColleges.map((college) => (
              <div key={college.id} className="col-12 col-lg-6">
                <div className="card h-100 shadow-sm">
                  <div className="card-header">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h5 className="card-title font-heading mb-2">{college.name}</h5>
                        <div className="d-flex align-items-center text-muted mb-2">
                          <MapPin size={16} className="me-1" />
                          <small>
                            {college.city}, {college.state}
                          </small>
                        </div>
                        <div className="d-flex align-items-center mb-3">
                          <Star size={16} className="text-warning me-1" />
                          <small className="fw-medium">{college.rating}/5</small>
                          <small className="text-muted ms-2">({college.reviews} reviews)</small>
                        </div>
                      </div>
                      <span className="badge bg-primary-green">{college.type}</span>
                    </div>
                  </div>

                  <div className="card-body">
                    {/* Fees & Placement */}
                    <div className="row g-3 mb-4">
                      <div className="col-6">
                        <div className="p-3 bg-light rounded">
                          <div className="d-flex align-items-center mb-1">
                            <DollarSign size={18} className="text-primary-green me-2" />
                            <small className="fw-medium">Annual Fees</small>
                          </div>
                          <div className="font-heading fw-bold text-primary-green">₹{college.fees}</div>
                        </div>
                      </div>
                      <div className="col-6">
                        <div className="p-3 bg-light rounded">
                          <div className="d-flex align-items-center mb-1">
                            <TrendingUp size={18} className="text-primary-green me-2" />
                            <small className="fw-medium">Avg Package</small>
                          </div>
                          <div className="font-heading fw-bold text-primary-green">₹{college.placement}</div>
                        </div>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="mb-3">
                      <div className="d-flex align-items-center mb-2">
                        <Award size={18} className="text-primary-green me-2" />
                        <small className="fw-medium">Key Achievements</small>
                      </div>
                      <div className="d-flex flex-wrap gap-1">
                        {college.achievements.map((achievement, index) => (
                          <span key={index} className="badge bg-light text-dark border">
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Courses */}
                    <div className="mb-4">
                      <div className="d-flex align-items-center mb-2">
                        <Users size={18} className="text-primary-green me-2" />
                        <small className="fw-medium">Available Courses</small>
                      </div>
                      <div className="d-flex flex-wrap gap-1">
                        {college.courses.slice(0, 3).map((course, index) => (
                          <span key={index} className="badge bg-secondary">
                            {course}
                          </span>
                        ))}
                        {college.courses.length > 3 && (
                          <span className="badge bg-secondary">+{college.courses.length - 3} more</span>
                        )}
                      </div>
                    </div>

                    {/* Register Button */}
                    <button
                      onClick={() => generatePromoCode(college.id, college.name)}
                      className="btn btn-primary w-100 mb-3"
                    >
                      Register Through Our Website
                    </button>

                    {/* Show Promo Code if generated */}
                    {promoCodes[college.id] && (
                      <div className="alert alert-success text-center">
                        <small className="text-muted d-block mb-1">Your Exclusive Promo Code:</small>
                        <div className="font-heading fw-bold fs-5 text-success">{promoCodes[college.id]}</div>
                        <small className="text-muted">Use this code for up to 10% discount on tuition fees</small>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredColleges.length === 0 && (
            <div className="text-center py-5">
              <p className="fs-5 text-muted">No colleges found matching your criteria. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </section>

      <Footer/>
    </div>
  )
}
