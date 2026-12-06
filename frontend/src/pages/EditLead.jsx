
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";

const EditLead = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    source: "Website",
    status: "New",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const response = await API.get(`/leads/${id}`);
        const lead = response.data;

        setFormData({
          name: lead.name || "",
          email: lead.email || "",
          phone: lead.phone || "",
          source: lead.source || "Website",
          status: lead.status || "New",
        });
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load lead.");
      } finally {
        setLoading(false);
      }
    };

    fetchLead();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await API.put(`/leads/${id}`, formData);

      navigate(`/leads/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update lead.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="edit-lead-page">
      <Header title="Edit Lead" />

      <div className="add-lead-content">
        <div className="add-lead-heading">
          <div>
            <h1>Edit Lead Information</h1>
            <p>Update your client's information and lead status.</p>
          </div>

          <button
            className="back-button"
            onClick={() => navigate(`/leads/${id}`)}
          >
            <ArrowLeft size={17} />
            Back to Details
          </button>
        </div>

        {loading ? (
          <p className="leads-message">Loading lead information...</p>
        ) : error && !formData.name ? (
          <p className="leads-error">{error}</p>
        ) : (
          <div className="add-lead-form-container">
            <div className="form-title">
              <Save size={22} />
              <h2>Edit Information</h2>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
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

              <div className="form-group">
                <label htmlFor="status">Lead Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Converted">Converted</option>
                </select>
              </div>

              {error && <p className="form-error">{error}</p>}

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => navigate(`/leads/${id}`)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="submit-lead-button"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default EditLead;
