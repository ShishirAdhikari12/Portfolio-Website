import Layout from "./components/layout/Layout2"
import About from "./components/sections/About2"
import Contact from "./components/sections/Contact3"
// import DeveloperSnapshot from "./components/sections/DeveloperSnapshot"
import Education from "./components/sections/Education2"
import Hero from "./components/sections/Hero2"
import LearningPath from "./components/sections/LearningPath"
import Projects from "./components/sections/Projects2"
import Skills from "./components/sections/Skills2"

function App() {

  return (
    <>
      <Layout >
        <Hero />
        <About />
        <Skills />
        <Projects />
        {/* <DeveloperSnapshot /> */}
        <LearningPath />
        <Education />
        <Contact />
      </Layout>
    </>
  )
}

export default App
