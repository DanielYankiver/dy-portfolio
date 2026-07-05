import { useEffect, useState } from 'react';
import Boot from './components/Boot/Boot';
import BootTheater from './components/BootTheater/BootTheater';
import Starfield from './components/Starfield/Starfield';
import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import Work from './components/Work/Work';
import Expertise from './components/Expertise/Expertise';
import Experience from './components/Experience/Experience';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function useHashRoute() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return hash;
}

function App() {
  const [booted, setBooted] = useState(false);
  const route = useHashRoute();
  const onIntro = route === '#/intro';

  // Visiting the intro counts as having seen the boot — no replay on return.
  useEffect(() => {
    if (onIntro) setBooted(true);
  }, [onIntro]);

  return (
    <div className="App">
      <Starfield />
      <div className="crt" aria-hidden="true" />
      {onIntro ? (
        <BootTheater />
      ) : !booted ? (
        <Boot onDone={() => setBooted(true)} />
      ) : (
        <div className="screen">
          <Nav />
          <main>
            <Hero />
            <Work />
            <Expertise />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
