import Curriculum from "./components/core/curriculum";
import Hero from "./components/core/hero";
import Navbar from "./components/core/navbar";
import { Separator } from "./components/ui/separator";

export function App() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground max-w-7xl mx-auto flex flex-col *:even:my-16 px-6 sm:px-10 py-8">
        <Hero />
        <Separator />
        <Curriculum />
        <Separator />
      </main>
    </>
  );
}

export default App;
