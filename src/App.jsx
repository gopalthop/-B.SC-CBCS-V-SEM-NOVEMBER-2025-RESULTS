import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Prank from "./pages/Prank/Prank";
import "./index.css"; // Assuming your global styles are here

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/results" element={<Prank />} />
      </Routes>
    </Router>
  );
}

export default App;
