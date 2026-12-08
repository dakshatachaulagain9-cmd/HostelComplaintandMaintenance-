import Home from './pages/Landing.jsx'
import {Routes, Route} from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import NotFound from './pages/NotFound.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import TermsAndCondition from './pages/TermsAndCondition.jsx';
export default function App() {
  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<Home />}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/terms" element={<TermsAndCondition/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Route>
    </Routes>
  );
}