import { useState } from 'react';
import Boot from './components/Boot/Boot';
import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import Work from './components/Work/Work';
import Expertise from './components/Expertise/Expertise';
import Experience from './components/Experience/Experience';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [booted, setBooted] = useState(false);

  return (
    <div className="App">
      <div className="crt" aria-hidden="true" />
      {!booted ? (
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
