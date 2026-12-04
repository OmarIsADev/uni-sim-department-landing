import Curriculum from "./components/core/curriculum";
import Navbar from "./components/core/navbar";

export function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground max-w-7xl mx-auto">
        <Curriculum />
      </main>
    </>
  );
}

export default App;
