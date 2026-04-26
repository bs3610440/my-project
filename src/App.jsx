import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar/Navbar.jsx'
import Login from "./Components/Auth/Login.jsx";
import Signup from "./Components/Auth/Signup.jsx";
import Otp from "./Components/Otp/Otp.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path = "/signup" element={<Signup/>} />
         <Route path = "/otp" element={<Otp/>} />

      </Routes>

          </BrowserRouter>

  )
}
