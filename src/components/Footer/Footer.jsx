import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { Link } from "react-router-dom"

export const Footer = () => {
  return (
    <footer className="bg-light border-top">
      <div className="container py-5">
        <div className="row g-4">
          {/* Brand Section */}
          <div className="col-12 col-md-6 col-lg-3">
            <Link to="/" className="d-flex align-items-center text-decoration-none mb-3">
              <GraduationCap size={32} style={{ color: "var(--primary-color)" }} className="me-2" />
              <span className="font-space-grotesk fw-bold fs-4">CareerPath</span>
            </Link>
            <p className="text-muted font-dm-sans small mb-3" style={{ lineHeight: "1.6" }}>
              Your trusted partner in academic success. We guide students and parents through college selection, career
              counseling, and exam preparation.
            </p>
            <div className="d-flex gap-3">
              <Link to="#" className="text-muted">
                <Facebook size={20} />
              </Link>
              <Link to="#" className="text-muted">
                <Twitter size={20} />
              </Link>
              <Link to="#" className="text-muted">
                <Instagram size={20} />
              </Link>
              <Link to="#" className="text-muted">
                <Linkedin size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="font-space-grotesk fw-semibold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              {[
                { name: "College Finder", to: "/college-finder" },
                { name: "Counseling Services", to: "/counseling" },
                { name: "Competitive Exams", to: "/exams" },
                { name: "Parent Guide", to: "/parent-guide" },
              ].map((link) => (
                <li key={link.name} className="mb-2">
                  <Link to={link.to} className="text-muted text-decoration-none font-dm-sans small">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="font-space-grotesk fw-semibold mb-3">Our Services</h5>
            <ul className="list-unstyled">
              {["College Selection", "Career Counseling", "Exam Preparation", "Scholarship Guidance"].map((service) => (
                <li key={service} className="mb-2">
                  <span className="text-muted font-dm-sans small">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="font-space-grotesk fw-semibold mb-3">Contact Us</h5>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center">
                <Mail size={16} style={{ color: "var(--primary-color)" }} className="me-3" />
                <span className="text-muted font-dm-sans small">info@careerpath.com</span>
              </div>
              <div className="d-flex align-items-center">
                <Phone size={16} style={{ color: "var(--primary-color)" }} className="me-3" />
                <span className="text-muted font-dm-sans small">+1 (555) 123-4567</span>
              </div>
              <div className="d-flex align-items-center">
                <MapPin size={16} style={{ color: "var(--primary-color)" }} className="me-3" />
                <span className="text-muted font-dm-sans small">123 Education St, Learning City, LC 12345</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row mt-4 pt-4 border-top">
          <div className="col-12 col-md-6">
            <p className="text-muted font-dm-sans small mb-0">© 2024 CareerPath. All rights reserved.</p>
          </div>
          <div className="col-12 col-md-6 text-md-end">
            <div className="d-flex flex-column flex-md-row gap-3 justify-content-md-end">
              <Link to="#" className="text-muted text-decoration-none font-dm-sans small">
                Privacy Policy
              </Link>
              <Link to="#" className="text-muted text-decoration-none font-dm-sans small">
                Terms of Service
              </Link>
              <Link to="#" className="text-muted text-decoration-none font-dm-sans small">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
