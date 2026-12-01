import React from "react";
import { useSelector } from "react-redux";
import { selectData } from "./homeSlice";
import Hero from "../components/Hero";
import AboutMe from "../components/AboutMe";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import { BackToTop } from "../components/globalStyledComponents";
import Footer from "../components/Footer";
import Article from "../components/Article";
import Interests from "../components/Interests";
import { profile } from "../data";
import { useAppContext } from "../appContext";

export default function Home() {
  const { name } = useSelector(selectData);
  const { t } = useAppContext();

  React.useEffect(
    function () {
      document.title = `${profile.fullName || name} | ${t.documentTitle}`;
    },
    [name, t]
  );

  return (
    <>
      <Hero />
      <main>
        <AboutMe />
        <Experience />
        <Education />
        <Skills />
        <Projects />
        <Interests />
        <Article />
        <Contact />
      </main>
      <BackToTop home={"Home"} />
      <Footer />
    </>
  );
}
