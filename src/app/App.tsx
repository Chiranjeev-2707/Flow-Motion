import { Background } from "./components/Background";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/sections/Hero";
import { Features } from "./components/sections/Features";
import { Stats } from "./components/sections/Stats";
import { Timeline } from "./components/sections/Timeline";
import { Pricing } from "./components/sections/Pricing";
import { Testimonials } from "./components/sections/Testimonials";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";
import { useTheme } from "./components/lib/useTheme";

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-body text-foreground">
      <Background />
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggle} />

      <main>
        <Hero />
        <Features />
        <Stats />
        <Timeline />
        <Pricing />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
