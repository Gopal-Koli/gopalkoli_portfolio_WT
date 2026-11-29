import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
function App() {


  return (
    <>
      <Navbar/>
      <main>
      <Hero/>
      <Skills/>
      <Projects/>
      <Education/>
      <Experience/>
      <Contact/>

      </main>
      <footer>
        <p>
          © {new Date().getFullYear()} Gopal Koli.
          Built with ReactJS.
        </p>
      </footer>

    </>
  )
}

export default App
