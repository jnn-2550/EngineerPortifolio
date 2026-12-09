
import Navbar from '../components/Navbar';

import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import BackendShowcase from '../sections/BackendShowcase';
import Journey from '../sections/Journey';
import Contact from '../sections/Contact';

import Footer from '../components/Footer';

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <BackendShowcase />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Home;
