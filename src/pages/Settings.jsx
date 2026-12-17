
import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { initialAdmin } from "../data/adminData";

function Settings() {
  const [admin, setAdmin] = useLocalStorage(
    "banking_admin",
    initialAdmin
  );

  const [formData, setFormData] = useState(admin);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setMessage("Please fill in all required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[6-9]\d{9}$/;

    if (!emailPattern.test(formData.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (!phonePattern.test(formData.phone)) {
      setMessage("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    setAdmin(formData);
    setMessage("Profile updated successfully!");
  };

  const handleReset = () => {
    setFormData(admin);
    setMessage("");
  };

  return (
    <div>
      <div className="mb-4">
        <h2>Settings</h2>
        <p className="text-muted">
          Manage your administrator profile.
        </p>
      </div>

      {message && (
        <div
          className={`alert ${
            message.includes("successfully")
              ? "alert-success"
              : "alert-danger"
          }`}
        >
          {message}
        </div>
      )}

      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <h5 className="mb-0">Admin Profile</h5>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                className="form-control"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Role
              </label>

              <input
                type="text"
                className="form-control"
                value={formData.role}
                disabled
              />

              <small className="text-muted">
                Role cannot be changed in this demo.
              </small>
            </div>

            <button
              type="submit"
              className="btn btn-primary me-2"
            >
              Save Changes
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleReset}
            >
              Reset
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Settings;
