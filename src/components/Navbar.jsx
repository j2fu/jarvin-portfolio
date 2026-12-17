import { useState, useEffect } from "react";
import { CodeXml, Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

export function Navbar({ light, onToggle }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const sections = links.map(link => document.getElementById(link.toLowerCase()));
    function update(){
      const active = sections.filter(section => section && section.getBoundingClientRect().top < 150);
      setCurrent(window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-2 ? "contact" : active.at(-1)?.id);
    }
    function escape(event){if(event.key==="Escape") setOpen(false)}
    update();
    window.addEventListener("scroll", update, {passive:true});
    window.addEventListener("keydown", escape);
    return () => {window.removeEventListener("scroll",update);window.removeEventListener("keydown",escape)};
  },[]);
  return <header className="site-header">
    <div className="wrap header-row">
      <a className="brand" href="#hero" onClick={()=>setOpen(false)}><CodeXml size={29} strokeWidth={2.6}/>Jarvin Fu</a>
      <nav id="menu" aria-label="Main navigation" className={open ? "expanded" : ""}>
        {links.map(label=><a key={label} href={"#"+label.toLowerCase()} aria-current={current===label.toLowerCase()?"location":undefined} onClick={()=>setOpen(false)}>{label}</a>)}
      </nav>
      <ThemeToggle light={light} onToggle={onToggle}/>
      <button type="button" className="icon-button mobile-toggle" aria-controls="menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}