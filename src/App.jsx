import { BrowserRouter, Routes, Route } from "react-router-dom";
import Mainpage from "./comp/Mainpage.jsx";
import Loginpage from "./Logreg/Login.jsx";
import Registerpage from "./Logreg/Register.jsx";
import AdminLogin from "./Logreg/AdminLogin.jsx"; // Import the AdminLogin component

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main homepage */}
        <Route path="/" element={<Mainpage />} />

        {/* Login page */}
        <Route path="/login" element={<Loginpage />} />

        {/* Admin Login page */}
        <Route path="/admin-login" element={<AdminLogin />} />

        {/* Register page */}
        <Route path="/register" element={<Registerpage />} />

      </Routes>
    </BrowserRouter>
  );
}