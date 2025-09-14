import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { CollegeFinder } from './pages/ColllegeFinder/CollegeFinder'
import { Home } from "./pages/Home/Home";
import { Counseling } from "./pages/Counseling/Counseling";
import { Exams } from "./pages/Exams/Exams";
import { ParentGuide } from "./pages/ParentGuide/ParentGuide";
import { Services } from "./pages/Services/Services";
import { About } from "./pages/About/About";
import SignIn from "./pages/SignIn/SignIn";
import SignUp from "./pages/SignUp/SignUp";
function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<SignIn/>} />
          <Route path="/signup" element={<SignUp/>} />
          <Route path="/home" element={<Home/>} />
          <Route path="/college-finder" element={<CollegeFinder />} />
          <Route path="/counseling" element={<Counseling />} />
          <Route path="/exams" element={<Exams />} />
          <Route path="/parent-guide" element={<ParentGuide />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
        </Routes>
    </Router>
  );
}

export default App;
