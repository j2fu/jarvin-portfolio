import { ArrowDown, Download, Github, Mail } from "lucide-react";
import { StarBackground } from "./StarBackground";

export function HeroSection({light}) {
  return <section id="hero" className="hero">
    <StarBackground light={light}/>
    <div className="wrap hero-inner">
      <div className="intro">
        <p className="eyebrow hello">Hi, I’m</p>
        <h1>Jarvin <span>Fu</span></h1>
        <p className="role">Software Engineer</p>
        <p className="summary">I build full-stack applications, AI tools for developers, and gameplay systems for indie studios.</p>
        <div className="actions">
          <a className="button solid" href="#projects">View my work <ArrowDown size={17}/></a>
          <a className="button outline" href={import.meta.env.BASE_URL+"Jiayuan_Fu_2026_Resume.pdf"} download="Jiayuan_Fu_2026_Resume.pdf"><Download size={17}/>Résumé</a>
        </div>
        <div className="socials">
          <a href="https://github.com/j2fu" aria-label="GitHub profile"><Github size={21}/></a>
          <a href="mailto:j2fu777@gmail.com" aria-label="Email Jiayuan"><Mail size={22}/></a>
        </div>
      </div>
    </div>
  </section>
}