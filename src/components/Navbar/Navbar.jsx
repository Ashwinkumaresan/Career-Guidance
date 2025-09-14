import { useState } from "react"
import { GraduationCap, Menu, X } from "lucide-react"
import { Link } from "react-router-dom"
import { ChatbotMain } from "../Chatbot/ChatbotMain"

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navItems = [
        { name: "Home", to: "/home" },
        { name: "College Finder", to: "/college-finder" },
        { name: "Counseling", to: "/counseling" },
        { name: "Competitive Exams", to: "/exams" },
        { name: "Parent Guide", to: "/parent-guide" },
        { name: "Our Services", to: "/services" },
        { name: "About Us", to: "/about" },
    ]

    return (
       <>
       <ChatbotMain/>
        <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top border-bottom">
            <div className="container-fluid">
                {/* Logo */}
                <Link to={"/"} className="navbar-brand d-flex align-items-center">
                    <GraduationCap className="me-2 text-primary" size={32} />
                    <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: "bold", fontSize: "1.25rem" }}>
                        CareerPath
                    </span>
                </Link>
                <div>
                    {/* <button className="btn btn-primary me-2 d-lg-none ">
                        Get Started
                    </button> */}
                    {/* Mobile toggle button */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-expanded={isMenuOpen}
                        aria-label="Toggle navigation"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Navigation items */}
                <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}>
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        {navItems.map((item) => (
                            <li key={item.name} className="nav-item">
                                <Link
                                    to={item.to}
                                    className="nav-link text-muted"
                                    style={{
                                        fontFamily: "var(--font-dm-sans)",
                                        transition: "color 0.2s ease",
                                    }}
                                    onClick={() => setIsMenuOpen(false)}
                                    onMouseEnter={(e) => (e.target.style.color = "#059669")}
                                    onMouseLeave={(e) => (e.target.style.color = "#6c757d")}
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                        {/* <li className="nav-item ms-2">
                            <button className="btn btn-primary d-none d-lg-block">
                                Get Started
                            </button>
                        </li> */}
                    </ul>
                </div>
            </div>
        </nav>
       </>
    )
}
