import { GraduationCap, Users, BookOpen, Trophy, ArrowRight, Star } from "lucide-react"
import { Navbar } from "../../components/Navbar/Navbar"
import { Footer } from "../../components/Footer/Footer"
import { Link } from "react-router-dom"
import { CounselingModal } from "../../components/CounselingModel/CounselingModal"
import { useState } from "react"

export const Home = () => {
    const [showModal, setShowModal] = useState(true);

    return (
        <div className="min-vh-100">
            <Navbar />

            <section className="hero-section py-5">
                <div className="container py-5">
                    <div className="row">
                        <div className="col-12 text-center">
                            <h1 className="font-heading fw-bold display-3 mb-4">
                                Your Journey to
                                <span className="text-primary-green"> Academic Success</span>
                                <br />
                                Starts Here
                            </h1>
                            <p className="fs-5 text-muted mb-5 mx-auto" style={{ maxWidth: "48rem", lineHeight: "1.6" }}>
                                Discover the perfect college, get expert counseling, and ace competitive exams with our comprehensive
                                career guidance platform trusted by thousands of students and parents.
                            </p>
                            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center align-items-center">
                                <Link to="/college-finder" className="btn btn-primary btn-lg px-4 py-1 text-decoration-none">
                                    Find Your College
                                    <ArrowRight className="ms-2" size={20} />
                                </Link>
                                <Link to="/counseling" className="btn btn-outline-primary btn-lg px-4 py-1 text-decoration-none">
                                    Book Free Counseling
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-5 bg-light">
                <div className="container">
                    <div className="row mb-5">
                        <div className="col-12 text-center">
                            <h2 className="font-heading fw-bold display-5 mb-3">Everything You Need for Academic Success</h2>
                            <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "32rem" }}>
                                From college selection to exam preparation, we provide comprehensive guidance every step of the way.
                            </p>
                        </div>
                    </div>

                    <div className="row g-4">
                        {[
                            {
                                icon: GraduationCap,
                                title: "College Finder",
                                description:
                                    "Discover colleges that match your course preferences and location with exclusive promo codes.",
                                to: "/college-finder",
                            },
                            {
                                icon: Users,
                                title: "Expert Counseling",
                                description: "Get personalized guidance from experienced counselors to make informed career decisions.",
                                to: "/counseling",
                            },
                            {
                                icon: BookOpen,
                                title: "Exam Preparation",
                                description: "Access comprehensive resources for engineering, medical, and other competitive exams.",
                                to: "/exams",
                            },
                            {
                                icon: Trophy,
                                title: "Success Stories",
                                description: "Join thousands of students who achieved their academic goals with our guidance.",
                                to: "/about",
                            },
                        ].map((feature, index) => (
                            <div key={index} className="col-12 col-md-6 col-lg-3">
                                <div className="card h-100 text-center border-0 shadow-sm">
                                    <div className="card-body p-4">
                                        <div className="mb-3">
                                            <feature.icon size={48} className="text-primary-green" />
                                        </div>
                                        <h5 className="card-title font-heading fw-semibold">{feature.title}</h5>
                                        <p className="card-text text-muted mb-4" style={{ lineHeight: "1.6" }}>
                                            {feature.description}
                                        </p>
                                        <Link to={feature.to} className="btn btn-link text-primary-green p-0 text-decoration-none">
                                            Learn More
                                            <ArrowRight className="ms-2" size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-5">
                <div className="container">
                    <div className="row text-center g-4">
                        {[
                            { number: "10,000+", label: "Students Guided" },
                            { number: "500+", label: "Partner Colleges" },
                            { number: "95%", label: "Success Rate" },
                        ].map((stat, index) => (
                            <div key={index} className="col-12 col-md-4">
                                <div className="font-heading fw-bold text-primary-green display-2">{stat.number}</div>
                                <div className="fs-5 text-muted">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-5 bg-light">
                <div className="container">
                    <div className="row mb-5">
                        <div className="col-12 text-center">
                            <h2 className="font-heading fw-bold display-5 mb-3">What Students & Parents Say</h2>
                            <p className="fs-5 text-muted">Real stories from families who found success with CareerPath</p>
                        </div>
                    </div>

                    <div className="row g-4">
                        {[
                            {
                                name: "Priya Sharma",
                                role: "Engineering Student",
                                content:
                                    "CareerPath helped me find the perfect engineering college with a great scholarship. The counseling was invaluable!",
                                rating: 5,
                            },
                            {
                                name: "Rajesh Kumar",
                                role: "Parent",
                                content:
                                    "As a parent, I was overwhelmed by college options. CareerPath made the process clear and stress-free for our family.",
                                rating: 5,
                            },
                            {
                                name: "Anita Patel",
                                role: "Medical Student",
                                content:
                                    "The exam preparation resources and coaching center recommendations were spot-on. I cleared NEET on my first attempt!",
                                rating: 5,
                            },
                        ].map((testimonial, index) => (
                            <div key={index} className="col-12 col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm">
                                    <div className="card-body p-4">
                                        <div className="mb-3">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <Star key={i} size={16} className="text-warning" fill="currentColor" />
                                            ))}
                                        </div>
                                        <p className="text-muted mb-4" style={{ lineHeight: "1.6" }}>
                                            "{testimonial.content}"
                                        </p>
                                        <div>
                                            <div className="font-heading fw-semibold">{testimonial.name}</div>
                                            <div className="small text-muted">{testimonial.role}</div>
                                        </div>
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
                        <div className="col-12 col-lg-8 mx-auto text-center">
                            <h2 className="font-heading fw-bold display-5 mb-4">Ready to Start Your Academic Journey?</h2>
                            <p className="fs-5 text-muted mb-5">
                                Join thousands of students who have found their path to success with our expert guidance.
                            </p>
                            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                                <Link to={"/college-finder"} className="btn btn-primary btn-lg px-4 py-1 text-decoration-none">
                                    Get Started Today
                                    <ArrowRight className="ms-2" size={20} />
                                </Link>
                                <Link to={"/counseling"} className="btn btn-outline-primary btn-lg px-4 py-1 text-decoration-none">
                                    Schedule a Call
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
            <CounselingModal show={showModal} onClose={() => setShowModal(false)} />
        </div>
    )
}
