import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";

function App() {
  return (
    <>
      <Navbar />

      <main id="home">
        <Hero />
      </main>
    </>
  );
}

export default App;