import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  CalendarDays,
  User,
    Pencil,
  Trash2,
} from "lucide-react";
import "./LeadDetails.css";
import Header from "../components/Header";
import API from "../services/api";

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [noteText, setNoteText] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState("");

  const [followUpDate, setFollowUpDate] = useState("");
  const [savingFollowUp, setSavingFollowUp] = useState(false);
  const [followUpError, setFollowUpError] = useState("");

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const response = await API.get(`/leads/${id}`);
        // setLead(response.data.lead);
        setLead(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load lead details.");
      } finally {
        setLoading(false);
      }
    };

    fetchLead();
  }, [id]);

  const handleAddNote = async (e) => {
    e.preventDefault();

    if (!noteText.trim()) {
      setNoteError("Please enter a note.");
      return;
    }

    try {
      setSavingNote(true);
      setNoteError("");

      const response = await API.post(`/leads/${id}/notes`, {
        text: noteText,
      });

      setLead(response.data.lead);
      setNoteText("");
    } catch (err) {
      setNoteError(err.response?.data?.message || "Failed to add note.");
    } finally {
      setSavingNote(false);
    }
  };

  const handleScheduleFollowUp = async (e) => {
    e.preventDefault();

    if (!followUpDate) {
      setFollowUpError("Please select a follow-up date.");
      return;
    }

    try {
      setSavingFollowUp(true);
      setFollowUpError("");

      const response = await API.patch(`/leads/${id}/follow-up`, {
        followUpDate,
      });

      setLead(response.data.lead);
    } catch (err) {
      setFollowUpError(
        err.response?.data?.message || "Failed to schedule follow-up.",
      );
    } finally {
      setSavingFollowUp(false);
    }
  };

  const handleDeleteLead = async () => {
  const confirmDelete = window.confirm(
    `Are you sure you want to delete ${lead.name}?`
  );

  if (!confirmDelete) return;

  try {
    await API.delete(`/leads/${id}`);
    navigate("/leads");
  } catch (err) {
    alert(err.response?.data?.message || "Failed to delete lead.");
  }
};

  return (
    <div className="lead-details-page">
      <Header title="Lead Details" />

      <div className="lead-details-content">
        <button className="back-button" onClick={() => navigate("/leads")}>
          <ArrowLeft size={17} />
          Back to Leads
        </button>

        {loading ? (
          <p className="leads-message">Loading lead details...</p>
        ) : error ? (
          <p className="leads-error">{error}</p>
        ) : lead ? (
          <div className="lead-details-card">
            <div className="lead-details-heading">
              <div className="lead-avatar">
                <User size={28} />
              </div>

              <div className="lead-title-info">
                <h1>{lead.name}</h1>
                <span className={`status-badge ${lead.status.toLowerCase()}`}>
                  {lead.status}
                </span>
              </div>

             <div className="lead-header-actions">
  <button
    className="edit-lead-button"
    onClick={() => navigate(`/leads/${id}/edit`)}
  >
    <Pencil size={17} />
    Edit Lead
  </button>

  <button
    className="delete-details-button"
    onClick={handleDeleteLead}
  >
    <Trash2 size={17} />
    Delete Lead
  </button>
</div>
            </div>

            <div className="lead-details-grid">
              <div className="detail-item">
                <Mail size={19} />
                <div>
                  <span>Email Address</span>
                  <p>{lead.email}</p>
                </div>
              </div>

              <div className="detail-item">
                <Phone size={19} />
                <div>
                  <span>Phone Number</span>
                  <p>{lead.phone || "Not provided"}</p>
                </div>
              </div>

              <div className="detail-item">
                <User size={19} />
                <div>
                  <span>Lead Source</span>
                  <p>{lead.source}</p>
                </div>
              </div>
              </div>

              <div className="follow-up-section">
                <h2>Schedule Follow-up</h2>
                <p className="follow-up-description">
                  Set a date to contact this lead again.
                </p>

                <form
                  onSubmit={handleScheduleFollowUp}
                  className="follow-up-form"
                >
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                  />

                  <button type="submit" disabled={savingFollowUp}>
                    {savingFollowUp ? "Saving..." : "Schedule Follow-up"}
                  </button>
                </form>

                {followUpError && <p className="form-error">{followUpError}</p>}

                {lead.followUpDate && (
                  <p className="current-follow-up">
                    Current follow-up date:{" "}
                    {new Date(lead.followUpDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            

            <div className="lead-notes-section">
              <h2>Notes & Activities</h2>
              <p className="notes-description">
                Keep track of your conversations and activities with this lead.
              </p>

              <form onSubmit={handleAddNote} className="note-form">
                <textarea
                  placeholder="Write a note about this lead..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  rows={3}
                />

                {noteError && <p className="form-error">{noteError}</p>}

                <button type="submit" disabled={savingNote}>
                  {savingNote ? "Adding Note..." : "Add Note"}
                </button>
              </form>

              <div className="notes-list">
                {lead.notes && lead.notes.length > 0 ? (
                  [...lead.notes].reverse().map((note, index) => (
                    <div className="note-item" key={note._id || index}>
                      <p>{note.text}</p>
                      <span>{new Date(note.createdAt).toLocaleString()}</span>
                    </div>
                  ))
                ) : (
                  <p className="no-notes">No notes added yet.</p>
                )}
              </div>
            </div>

            <div className="lead-created-date">
              Created: {new Date(lead.createdAt).toLocaleDateString()}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default LeadDetails;
