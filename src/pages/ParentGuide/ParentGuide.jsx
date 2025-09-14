import React from 'react'
import { Footer } from '../../components/Footer/Footer'
import { Navbar } from '../../components/Navbar/Navbar'
import { Heart, Shield, Users, BookOpen, CheckCircle } from "lucide-react"


export const ParentGuide = () => {
    return (
        <div className="min-vh-100">
            <Navbar />

            <section className="py-5 bg-light">
                <div className="container text-center py-4">
                    <h1 className="font-heading fw-bold display-4 mb-4">Parent's Guide to Career Success</h1>
                    <p className="fs-5 text-muted mx-auto" style={{ maxWidth: "48rem", lineHeight: "1.6" }}>
                        Supporting your child's academic journey with expert guidance, practical tips, and comprehensive resources
                        for making informed career decisions together.
                    </p>
                </div>
            </section>

            <section className="py-5">
                <div className="container">
                    <div className="row g-4 mb-5">
                        {[
                            {
                                icon: Heart,
                                title: "Emotional Support",
                                description: "Learn how to provide the right emotional backing during crucial decision-making phases",
                            },
                            {
                                icon: Shield,
                                title: "Financial Planning",
                                description:
                                    "Understand education costs, scholarships, and smart investment strategies for your child's future",
                            },
                            {
                                icon: Users,
                                title: "Communication Tips",
                                description: "Effective ways to discuss career options and maintain open dialogue with your teenager",
                            },
                            {
                                icon: BookOpen,
                                title: "Academic Guidance",
                                description: "How to help with subject selection, exam preparation, and study schedule management",
                            },
                        ].map((guide, index) => (
                            <div key={index} className="col-12 col-md-6 col-lg-3">
                                <div className="card text-center h-100 border-0 shadow-sm">
                                    <div className="card-body p-4">
                                        <div className="mb-3">
                                            <guide.icon size={48} className="text-primary-green" />
                                        </div>
                                        <h5 className="card-title font-heading fw-semibold">{guide.title}</h5>
                                        <p className="card-text text-muted">{guide.description}</p>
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
                        <div className="col-12 col-lg-10 mx-auto">
                            <h2 className="font-heading fw-bold display-6 text-center mb-5">
                                Key Stages in Your Child's Journey
                            </h2>

                            <div className="table-responsive">
                                <table className="table table-bordered table-striped table-hover align-middle">
                                    <thead className="table-light">
                                        <tr>
                                            <th style={{ width: "15%" }}>Stage</th>
                                            <th style={{ width: "20%" }}>Title</th>
                                            <th style={{ width: "40%" }}>Description</th>
                                            <th style={{ width: "25%" }}>Tips</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            {
                                                stage: "Class 10th",
                                                title: "Stream Selection",
                                                description:
                                                    "Help your child choose between Science, Commerce, or Arts based on interests and aptitude",
                                                tips: ["Assess strengths and interests", "Research career options", "Consult with teachers"],
                                            },
                                            {
                                                stage: "Class 12th",
                                                title: "College Preparation",
                                                description:
                                                    "Navigate entrance exams, college applications, and course selection decisions",
                                                tips: [
                                                    "Plan entrance exam strategy",
                                                    "Research colleges and courses",
                                                    "Prepare application documents",
                                                ],
                                            },
                                            {
                                                stage: "College Years",
                                                title: "Skill Development",
                                                description:
                                                    "Support internships, skill building, and career preparation activities",
                                                tips: ["Encourage internships", "Support skill development", "Network building guidance"],
                                            },
                                        ].map((stage, index) => (
                                            <tr key={index}>
                                                <td>
                                                    <span className="text-primary fs-6">{stage.stage}</span>
                                                </td>
                                                <td>
                                                    <h6 className="mb-0 fw-semibold">{stage.title}</h6>
                                                </td>
                                                <td className="text-muted">{stage.description}</td>
                                                <td>
                                                    <ul className="list-unstyled mb-0">
                                                        {stage.tips.map((tip, tipIndex) => (
                                                            <li key={tipIndex} className="small text-muted">
                                                                <CheckCircle size={12} className="text-success me-1" />
                                                                {tip}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-12 text-center">
                            <h2 className="font-heading fw-bold display-6 mb-4">Ready to Support Your Child's Success?</h2>
                            <p className="fs-5 text-muted mb-4">
                                Join our parent community and get expert guidance for your child's academic journey.
                            </p>
                            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                                <a href="/counseling" className="btn btn-primary btn-lg px-4 py-1 text-decoration-none">
                                    Book Family Counseling
                                </a>
                                <a href="/services" className="btn btn-outline-primary btn-lg px-4 py-1 text-decoration-none">
                                    View Our Services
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
