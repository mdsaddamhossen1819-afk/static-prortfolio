
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import About from './components/pages/about';
import Contact from './components/pages/contact';
import Hero from './components/pages/home';
import Login from './components/pages/login';
import Skills from './components/pages/skills';

const App = () => {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar></Navbar>
      <main>
        <section id='home'>
          <Hero></Hero>
        </section>
        <section id='about'>
          <About></About>
        </section>
        <section id='skills'>
          <Skills></Skills>
        </section>
       <section id='contact'>
         <Contact></Contact>
       </section>
       <section id='login'>
        <Login></Login>
       </section>
      </main>
      <Footer></Footer>
    </div>

  );
};

export default App;