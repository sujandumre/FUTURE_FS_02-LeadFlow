
import { Bell, Search } from "lucide-react";
import "./Header.css";

const Header = ({ title }) => {
  return (
    <header className="header">
      <div className="header-left">
        <h2>{title}</h2>
        <p>Welcome back! Here's what's happening with your leads.</p>
      </div>

      <div className="header-right">
        <div className="header-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <button className="notification-button">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="header-profile">
          <div className="profile-avatar">A</div>
          <div className="profile-info">
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
