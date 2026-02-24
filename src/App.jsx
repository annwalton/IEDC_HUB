import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SubmitIdea from "./pages/SubmitIdea";
import Events from "./pages/Events";
import Team from "./pages/Team";
import Gallery from "./pages/Gallery"; 
import Facilities from "./pages/Facilities";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/team" element={<Team />} />
        <Route path="/gallery" element={<Gallery />} /> {/* <--- 2. ADD ROUTE */}
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/submit-idea" element={<SubmitIdea />} />
        <Route path="/facilities" element={<Facilities />} />
      </Routes>
    </Router>
  );
}

export default App;