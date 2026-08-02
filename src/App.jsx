import { Helmet } from "react-helmet-async";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import CodingProfiles from "./sections/CodingProfiles";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import { useTheme } from "./hooks/useTheme";
import { profile } from "./data/resumeData";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Helmet>
        <title>{profile.name} | {profile.title}</title>
        <meta name="description" content={profile.tagline} />
      </Helmet>

      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <CodingProfiles />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
