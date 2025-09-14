import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import axios from "axios";
import { GraduationCap } from "lucide-react";

export default function SignUp() {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        confirmPassword: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            setIsSubmitting(false);
            return;
        }

        try {
            await axios.post("https://api.ozopool.in/users/signup/", {
                username: formData.username,
                password: formData.password,
            });

            alert("Sign up successful! Please log in.");
            navigate("/home");
        } catch (error) {
            console.error("Signup Error:", error.response?.data || error.message);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container">
            <div className="row justify-content-center min-vh-100 align-items-center">
                <div className="col-md-8 col-lg-6 col-xl-5">
                    <div className="card mt-5 border p-4 rounded">
                        <div className="card-header text-center bg-white border-0">
                            <GraduationCap className="me-2 text-primary" size={32} />
                            <span style={{ fontFamily: "var(--font-space-grotesk)", fontWeight: "bold", fontSize: "1.25rem" }}>
                                CareerPath
                            </span>
                            <p className="text-muted my-2">Create a new account</p>
                        </div>

                        <div className="card-body">
                            <form onSubmit={handleSubmit}>
                                {/* Username */}
                                <div className="mb-3">
                                    <label htmlFor="username" className="form-label">
                                        Username
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaUser />
                                        </span>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="username"
                                            placeholder="Enter your username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Password */}
                                <div className="mb-3">
                                    <label htmlFor="password" className="form-label">
                                        Password
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaLock />
                                        </span>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="password"
                                            placeholder="Enter your password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Confirm Password */}
                                <div className="mb-3">
                                    <label htmlFor="confirmPassword" className="form-label">
                                        Confirm Password
                                    </label>
                                    <div className="input-group">
                                        <span className="input-group-text">
                                            <FaLock />
                                        </span>
                                        <input
                                            type="password"
                                            className="form-control"
                                            id="confirmPassword"
                                            placeholder="Confirm your password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 mb-3"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Signing up..." : "Sign Up"}
                                </button>
                            </form>

                            <div className="text-center">
                                <small>
                                    Already have an account?{" "}
                                    <Link to="/" className="fw-bold">
                                        Sign In
                                    </Link>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
