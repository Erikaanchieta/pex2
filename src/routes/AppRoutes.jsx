import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Schedule from "../pages/Schedule";
import Dashboard from "../pages/admin/Dashboard";
import AdminSchedule from "../pages/admin/AdminSchedule";
import AdminClients from "../pages/admin/AdminClients";
import AdminServices from "../pages/admin/AdminServices";
import AdminProfessionals from "../pages/admin/AdminProfessionals";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"        element={<Home />} />
      <Route path="/login"   element={<Login />} />
      <Route path="/schedule" element={<Schedule />} />

      <Route path="/admin"                    element={<Dashboard />} />
      <Route path="/admin/schedule"           element={<AdminSchedule />} />
      <Route path="/admin/clients"            element={<AdminClients />} />
      <Route path="/admin/services"           element={<AdminServices />} />
      <Route path="/admin/professionals"      element={<AdminProfessionals />} />
    </Routes>
  );
}
