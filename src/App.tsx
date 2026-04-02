import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import StatusBanner from './components/StatusBanner';
import Project from './components/Project';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ background: '#0a0a0f', minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar />
      <Hero />
      <StatusBanner />
      <About />
      <Skills />
      <Project />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
