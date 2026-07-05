import Nav from './components/Nav/Nav';
import Hero from './components/Hero/Hero';
import Work from './components/Work/Work';
import Expertise from './components/Expertise/Expertise';
import Experience from './components/Experience/Experience';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Nav />
      <Hero />
      <Work />
      <Expertise />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
