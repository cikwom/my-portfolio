import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";

function App() {
  return (
    <>
      <Navbar />

      <main id="home">
        <Hero />
        <About />
      </main>
    </>
  );
}

export default App;