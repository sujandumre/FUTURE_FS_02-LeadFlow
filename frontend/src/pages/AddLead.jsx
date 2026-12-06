
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, ArrowLeft } from "lucide-react";
import "./AddLead.css";
import Header from "../components/Header";
import API from "../services/api";

const AddLead = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    source: "Website",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Submit lead to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await API.post("/leads", formData);

      navigate("/leads");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create lead."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-lead-page">
      <Header title="Add New Lead" />

      <div className="add-lead-content">

        <div className="add-lead-heading">
          <div>
            <h1>Create New Lead</h1>
            <p>Add a new client to your lead management system.</p>
          </div>

          <button
            className="back-button"
            onClick={() => navigate("/leads")}
          >
            <ArrowLeft size={17} />
            Back to Leads
          </button>
        </div>

        <div className="add-lead-form-container">

          <div className="form-title">
            <UserPlus size={22} />
            <h2>Lead Information</h2>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Full Name *</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter client's full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>

              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="source">Lead Source</label>

              <select
                id="source"
                name="source"
                value={formData.source}
                onChange={handleChange}
              >
                <option value="Website">Website</option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
                <option value="Referral">Referral</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {error && (
              <p className="form-error">{error}</p>
            )}

            <div className="form-actions">
              <button
                type="button"
                className="cancel-button"
                onClick={() => navigate("/leads")}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="submit-lead-button"
                disabled={loading}
              >
                {loading ? "Creating..." : "Create Lead"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddLead;
