import Layout from "./components/Layout";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Education from "./pages/Education";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Achievements from "./pages/Achievements";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import MeshDivider from "./components/ui/MeshDivider";

export default function App() {
  return (
    <Layout>
      <Hero />
      <MeshDivider />
      <About />
      <MeshDivider />
      <Education />
      <MeshDivider />
      <Skills />
      <MeshDivider />
      <Projects />
      <MeshDivider />
      <Achievements />
      <MeshDivider />
      <Blog />
      <MeshDivider />
      <Contact />
    </Layout>
  );
}
