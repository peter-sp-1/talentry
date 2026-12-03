
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/landing/HeroSection";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}

export default App;
