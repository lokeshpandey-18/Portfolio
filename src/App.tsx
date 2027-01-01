import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Skills } from './components/Skills/Skills';
import { Projects } from './components/Projects/Projects';
import { GitHubSection } from './components/GitHub/GitHubSection';
import { Education } from './components/Education/Education';
import { Journey } from './components/Journey/Journey';
import { Certifications } from './components/Certifications/Certifications';
import { BrandOverview } from './components/About/BrandOverview';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <GitHubSection />
          <Education />
          <Journey />
          <Certifications />
          <BrandOverview />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
