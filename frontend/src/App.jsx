import Home from "./pages/Landing";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import NotFound from "./pages/NotFound.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import TermsAndCondition from "./pages/TermsAndCondition.jsx";
import { api } from "./api/client";
import { useEffect } from "react";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import GuestRoute from "./routes/GuestRoute.jsx";
import Complaints from "./pages/Complaints.jsx";

export default function App() {
  useEffect(() => {
    api("/health").then(console.log).catch(console.error);
  }, []);

  return (
    <Routes>
      <Route element={<Layout />}>

        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<TermsAndCondition />} />

        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/complaint" element={<Complaints />} />
        </Route>
        
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}