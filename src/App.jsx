
import "./App.css";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import JourneyPage from "./pages/JourneyPage";
import ContactPage from "./pages/ContactPage";
import FoundXPage from "./pages/FoundXPage";
import NativityGuardPage from "./pages/NativityGuardPage";
import GovConnectPage from "./pages/GovConnectPage";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/journey" element={<JourneyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/projects/found-x" element={<FoundXPage />} />
          <Route path="/projects/nativity-guard" element={<NativityGuardPage />} />
          <Route path="/projects/govconnect-x" element={<GovConnectPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
