import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Github, Mail } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection, Experience, Background } from "../components/AboutSection";
import { ProjectsSection } from "../components/ProjectsSection";

export function Home() {
  const [light,setLight] = useState(() => {
    try { return localStorage.getItem("theme") === "light"; }
    catch { return false; }
  });
  useEffect(()=>{
    document.documentElement.classList.toggle("light",light);
    try {localStorage.setItem("theme",light?"light":"dark")} catch { /* Private browsing */ }
  },[light]);
  useEffect(()=>{
    const anchor = document.getElementById(location.hash.slice(1));
    if(anchor) anchor.scrollIntoView({behavior:"instant"});
  },[]);
  return <>
    <Navbar light={light} onToggle={()=>setLight(!light)}/>
    <main>
      <HeroSection light={light}/>
      <AboutSection/>
      <Experience/>
      <ProjectsSection/>
      <Background/>
      <section id="contact" className="wrap section contact">
        <h2>Get in <span>touch</span></h2>
        <div className="actions">
          <a className="button solid" href="mailto:j2fu777@gmail.com"><Mail size={18}/>j2fu777@gmail.com</a>
          <a className="button outline" href="https://github.com/j2fu"><Github size={18}/>GitHub <ArrowUpRight size={15}/></a>
        </div>
      </section>
    </main>
    <footer className="wrap"><span>© {new Date().getFullYear()} Jiayuan Fu</span><a href="#hero">Back to top <ArrowUp size={15}/></a></footer>
  </>;
}