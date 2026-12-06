
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  RefreshCw,
  Trash2,
  Users,
} from "lucide-react";

import Header from "../components/Header";
import API from "../services/api";
import "./Leads.css";

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch leads from backend
  const fetchLeads = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/leads", {
        params: {
          search,
          status,
        },
      });

      setLeads(response.data.leads);
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Please log in to view your leads."
          : err.response?.data?.message || "Failed to load leads."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch whenever search or status changes
  useEffect(() => {
    fetchLeads();
  }, [search, status]);

  // Delete a lead
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lead?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/leads/${id}`);
      fetchLeads();
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete lead."
      );
    }
  };

  return (
    <div className="leads-page">
      <Header title="All Leads" />

      <div className="leads-content">

        {/* Page Heading */}
        <div className="leads-heading">
          <div>
            <h1>Manage Leads</h1>
            <p>View, search and manage all your client leads.</p>
          </div>

          <Link to="/add-lead" className="add-lead-button">
            <Plus size={18} />
            Add New Lead
          </Link>
        </div>

        {/* Leads Statistics */}
        <div className="leads-summary">
          <Users size={22} />
          <div>
            <h3>{leads.length}</h3>
            <p>Leads Found</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="leads-toolbar">

          <div className="leads-search">
            <Search size={19} />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
          </select>

          <button
            className="refresh-button"
            onClick={fetchLeads}
            title="Refresh leads"
          >
            <RefreshCw size={18} />
          </button>

        </div>

        {/* Leads Table */}
        <div className="leads-list-container">

          {loading ? (
            <p className="leads-message">Loading leads...</p>
          ) : error ? (
            <p className="leads-error">{error}</p>
          ) : leads.length === 0 ? (
            <div className="empty-leads">
              <Users size={40} />
              <h3>No leads found</h3>
              <p>Add a new lead or change your search filters.</p>
            </div>
          ) : (
            <div className="table-container">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Source</th>
                    <th>Status</th>
                    <th>Follow-up</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead._id}>
                     <td>
  <Link
    to={`/leads/${lead._id}`}
    className="lead-name-link"
  >
    {lead.name}
  </Link>
</td>

                      <td>{lead.email}</td>
                      <td>{lead.phone || "—"}</td>
                      <td>{lead.source}</td>

                      <td>
                        <span
                          className={`status-badge ${lead.status.toLowerCase()}`}
                        >
                          {lead.status}
                        </span>
                      </td>

                      <td>
                        {lead.followUpDate
                          ? new Date(lead.followUpDate).toLocaleDateString()
                          : "—"}
                      </td>

                      <td>
                        <button
                          className="delete-lead-button"
                          onClick={() => handleDelete(lead._id)}
                          title="Delete lead"
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Leads;
