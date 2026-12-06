
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserPlus,
  MessageCircle,
  CheckCircle,
  ArrowUpRight,
} from "lucide-react";
import "./Dashboard.css";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import API from "../services/api";

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/leads");
        setLeads(response.data.leads || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Leads",
      value: leads.length,
      icon: Users,
      color: "#2563eb",
      subtitle: "All registered leads",
    },
    {
      title: "New Leads",
      value: leads.filter((lead) => lead.status === "New").length,
      icon: UserPlus,
      color: "#7c3aed",
      subtitle: "Waiting for contact",
    },
    {
      title: "Contacted",
      value: leads.filter((lead) => lead.status === "Contacted").length,
      icon: MessageCircle,
      color: "#ea580c",
      subtitle: "Currently in progress",
    },
    {
      title: "Converted",
      value: leads.filter((lead) => lead.status === "Converted").length,
      icon: CheckCircle,
      color: "#16a34a",
      subtitle: "Successfully converted",
    },
  ];

  const recentLeads = leads.slice(0, 5);


const upcomingFollowUps = leads
  .filter((lead) => lead.followUpDate)
  .sort(
    (a, b) =>
      new Date(a.followUpDate) - new Date(b.followUpDate)
  )
  .slice(0, 5);


  return (
    <div className="dashboard-page">
      <Header title="Dashboard" />

      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Track and manage your client leads efficiently.</p>
          </div>
        </div>

        {error && <p className="leads-error">{error}</p>}

        <div className="stats-grid">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        <div className="recent-leads-section">
          <div className="section-header">
            <div>
              <h2>Recent Leads</h2>
              <p>Overview of your latest client leads.</p>
            </div>

            <Link to="/leads" className="view-all-button">
              View All
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="table-container">
            {loading ? (
              <p className="leads-message">Loading dashboard data...</p>
            ) : error ? (
              <p className="leads-message">Unable to load recent leads.</p>
            ) : recentLeads.length === 0 ? (
              <p className="leads-message">No leads available yet.</p>
            ) : (
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Source</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentLeads.map((lead) => (
                    <tr key={lead._id}>
                      <td>{lead.name}</td>
                      <td>{lead.email}</td>
                      <td>{lead.source}</td>
                      <td>
                        <span
                          className={`status-badge ${lead.status.toLowerCase()}`}
                        >
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        <section className="upcoming-followups-section">
  <div className="section-header">
    <div>
      <h2>Upcoming Follow-ups</h2>
      <p>Leads scheduled for follow-up</p>
    </div>

    <Link to="/leads" className="view-all-link">
      View All
    </Link>
  </div>

  {upcomingFollowUps.length > 0 ? (
    <div className="followups-list">
      {upcomingFollowUps.map((lead) => (
        <Link
          to={`/leads/${lead._id}`}
          className="followup-item"
          key={lead._id}
        >
          <div>
            <h3>{lead.name}</h3>
            <p>{lead.email}</p>
          </div>

          <span>
            {new Date(lead.followUpDate).toLocaleDateString()}
          </span>
        </Link>
      ))}
    </div>
  ) : (
    <p className="no-followups">
      No follow-ups scheduled yet.
    </p>
  )}
</section>
      </section>
      
    </div>
  );
};

export default Dashboard;
