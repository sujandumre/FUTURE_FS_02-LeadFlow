
import "./StatCard.css";

const StatCard = ({ title, value, icon: Icon, color, subtitle }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <div>
          <p className="stat-title">{title}</p>
          <h2>{value}</h2>
        </div>

        <div
          className="stat-icon"
          style={{ backgroundColor: color }}
        >
          <Icon size={23} color="#ffffff" />
        </div>
      </div>

      <p className="stat-subtitle">{subtitle}</p>
    </div>
  );
};

export default StatCard;
