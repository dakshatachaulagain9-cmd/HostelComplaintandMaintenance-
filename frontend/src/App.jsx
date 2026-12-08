import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TermsAndCondition from "./pages/TermsAndCondition";
import NotFound from "./pages/NotFound";
import Features from "./components/landing/Features";
export default function App() {
  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/terms" element={<TermsAndCondition/>}/>
        <Route path="*" element={<NotFound/>}/>
        <Route path="/features" element={<Features />} />
      </Route>
    </Routes>
  );
}