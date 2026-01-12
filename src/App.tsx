import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Videos } from './components/Videos';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { MatrixBackground } from './components/MatrixBackground';

function App() {
  return (
    <main className="bg-background min-h-screen selection:bg-primary selection:text-black">
      <MatrixBackground />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,65,0.03),transparent_50%)] z-10" />
      <div className="relative z-10">
        <Hero />
        <Videos />
        <Projects />
        <Skills />
        <Contact />

        <footer className="py-6 text-center text-gray-600 font-mono text-sm border-t border-gray-900 mt-12">
          <p>SYSTEM STATUS: ONLINE | © 2026</p>
        </footer>
      </div>
    </main>
  )
}

export default App
