

import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  CalendarDays,
  LogOut,
  BriefcaseBusiness,
} from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");
  navigate("/login", { replace: true });
};

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "All Leads",
      path: "/leads",
      icon: Users,
    },
    {
      name: "Add Lead",
      path: "/add-lead",
      icon: UserPlus,
    },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <BriefcaseBusiness size={28} />
        <h2>LeadFlow</h2>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-admin">
          <div className="admin-avatar">A</div>
          <div>
            <h4>Admin</h4>
            <p>Administrator</p>
          </div>
        </div>

        <button className="logout-button" onClick={handleLogout}>
  <LogOut size={18} />
  <span>Logout</span>
</button>
      </div>
    </aside>
  );
};

export default Sidebar;
