
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import AddLead from "./pages/AddLead";
import Login from "./pages/Login";
import LeadDetails from "./pages/LeadDetails";
import EditLead from "./pages/EditLead";
import PublicContact from "./pages/PublicContact";
import ProtectedRoute from "./components/ProtectedRoute";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<PublicContact />} />

        {/* Protected routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/*"
            element={
              <div className="app-layout">
                <Sidebar />

                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/leads" element={<Leads />} />
                    <Route path="/add-lead" element={<AddLead />} />
                    <Route path="/leads/:id" element={<LeadDetails />} />
                    <Route path="/leads/:id/edit" element={<EditLead />} />
                  </Routes>
                </main>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
