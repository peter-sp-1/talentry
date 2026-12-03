
import Navbar from "./components/layout/Navbar";
import Container from "./components/layout/Container";
import Button from "./components/ui/Button";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main>
        <Container className="py-24 text-center">
          <p className="mb-4 font-semibold text-brand-green">
            DISCOVER. SHOWCASE. HIRE.
          </p>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-brand-navy sm:text-6xl">
            Your next opportunity starts here.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">
            Find jobs, showcase your skills, hire talented people,
            and discover freelance opportunities — all in one place.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button>Get Started Free</Button>

            <Button variant="outline">
              Explore Opportunities
            </Button>
          </div>
        </Container>
      </main>
    </div>
  );
}

export default App;
