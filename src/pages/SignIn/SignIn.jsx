import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { GraduationCap } from "lucide-react";

export default function SignIn() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // setIsSubmitting(true);

    // try {
    //   const loginResponse = await axios.post(
    //     "https://api.ozopool.in/users/login/",
    //     formData,
    //     { headers: { "Content-Type": "application/json" } }
    //   );

    //   localStorage.setItem("access_token", loginResponse.data.accessToken);
    //   localStorage.setItem("Customer Type", loginResponse.data.customerType);
    //   localStorage.setItem("User Role", loginResponse.data.userRole);
    //   localStorage.setItem("User Id", loginResponse.data.userId);
    //   localStorage.setItem("username", formData.username);
    //   localStorage.setItem("timestamp", new Date().getTime());

    //   navigate("/device");
    // } catch (error) {
    //   console.error("Login Error:", error.response?.data || error.message);
    //   alert("Invalid credentials, please try again.");
    // } finally {
    //   setIsSubmitting(false);
    // }
    navigate("/home")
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
              <p className="text-muted my-2">Sign in to your account</p>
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
                      type={showPassword ? "text" : "password"}
                      className="form-control"
                      id="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={togglePasswordVisibility}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 mb-3"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Signing in..." : "Sign In"}
                </button>
              </form>

              <div className="text-center">
                <small>
                  Don’t have an account?{" "}
                  <Link to="/signup" className="fw-bold">
                    Sign Up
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
