import { useState } from "react";

export const CounselingModal = ({ show, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    purpose: "",
    details: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const counselingPurposes = [
    "College Admission Guidance",
    "Career Counseling",
    "Exam Preparation",
    "Scholarship Guidance",
    "Other",
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: "", phone: "", purpose: "", details: "" });
      setTimeout(() => {
        setShowSuccess(false);
        onClose(); // auto close after success
      }, 2000);
    }, 1500);
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content shadow-lg">
          <div className="modal-header">
            <h5 className="modal-title">Request Counseling Session</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {showSuccess && (
              <div className="alert alert-success mb-4" role="alert">
                <strong>Request Submitted Successfully!</strong> Our counselor will contact you within 24 hours.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-medium">Full Name *</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Phone Number *</label>
                <input
                  type="tel"
                  className="form-control"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-medium">Counseling Purpose *</label>
                <select
                  className="form-select"
                  value={formData.purpose}
                  onChange={(e) => handleInputChange("purpose", e.target.value)}
                  required
                >
                  <option value="">Select counseling purpose</option>
                  {counselingPurposes.map((purpose) => (
                    <option key={purpose} value={purpose}>
                      {purpose}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label fw-medium">Additional Details</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={formData.details}
                  onChange={(e) => handleInputChange("details", e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={isSubmitting || !formData.name || !formData.phone || !formData.purpose}
              >
                {isSubmitting ? "Submitting..." : "Request Counseling Session"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
