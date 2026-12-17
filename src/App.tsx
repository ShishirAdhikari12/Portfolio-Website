import Layout from "./components/layout/Layout2"
import About from "./components/sections/About2"
import Contact from "./components/sections/Contact"
import DeveloperSnapshot from "./components/sections/DeveloperSnapshot"
import Education from "./components/sections/Education"
import Hero from "./components/sections/Hero2"
import Projects from "./components/sections/Projects"
import Skills from "./components/sections/Skills2"

function App() {

  return (
    <>
      <Layout >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <DeveloperSnapshot />
        <Education />
        <Contact />
      </Layout>
    </>
  )
}

export default App
