import Landing from "./pages/Landing.jsx";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import NotFound from "./pages/NotFound.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import { api } from "./api/client";
import { useEffect } from "react";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import GuestRoute from "./routes/GuestRoute.jsx";
import Complaints from "./pages/Complaints.jsx";
import TermsAndCondition from "./pages/TermsAndCondition.jsx";
import Forbidden from "./pages/Forbidden.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";
import AdminComplaints from "./pages/AdminComplaints.jsx";
import AdminLayout from "./components/layout/AdminLayout.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminHostellers from "./pages/AdminHostellers.jsx";
import Profile from "./pages/Profile.jsx";
import AddPicture from "./pages/AddPicture.jsx";
export default function App() {
  useEffect(() => {
    api("/health").then(console.log).catch(console.error);
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>

        <Route path="/" element={<Landing />} />
        <Route path="/terms" element={<TermsAndCondition />} />
        <Route path="/forbidden" element={<Forbidden />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/complaints" element={<Complaints />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-picture" element={<AddPicture />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute roles={["admin"]} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/complaints" element={<AdminComplaints />} />
            <Route path="/admin/hostellers" element={<AdminHostellers />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}