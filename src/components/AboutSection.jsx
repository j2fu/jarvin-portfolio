import { createElement } from 'react';
import { ArrowUpRight, CodeXml, Database, Gamepad2, Network, FileText } from "lucide-react";

const jobs = [
  {company:"Raddan Studio LLC", job:"Software Engineer", time:"Apr 2026 – Present", logo:"raddan",
   points:[
    "I work with indie developers from the first playable prototype through integration. I build reusable foundations for controls, AI pathfinding, multiplayer networking and art assets in Unity and Godot.",
    "I give AI agents a map of the codebase, including dependencies and engine conventions, so non-programmers can request gameplay changes in plain language.",
    "I prototyped a plugin architecture with defined interfaces, configuration schemas and module tests to keep AI edits within a single feature."
   ]},
  {company:"EasleyDunn Games", job:"AI Core Engineer Intern", time:"Summer 2025", logo:"ED",
   points:[
    "On MonsterGridIron, I built a Unity Editor tool that let designers adjust AI parameters and inspect the decisions players made on the field.",
    "I implemented stamina and state transitions in C# and used utility scores to help ball carriers choose special moves based on available stamina."
   ]},
  {company:"Facade",job:"Full-Stack Software Engineer Intern",time:"Jan – Mar 2023",logo:"F",
   points:[
    "I built a React and Ant Design console for employee attendance and wrote Micronaut REST APIs for face enrollment, access and client records.",
    "I connected the console to external services through Node.js, Pipedream and webhooks."
   ]}
];

const skills = [
  [CodeXml,"Languages","Java, JavaScript, TypeScript, Python, C++, C#, SQL, GDScript"],
  [Network,"Web & backend","React, Ant Design, HTML, CSS, Spring Boot, Node.js, Micronaut, Java Servlet"],
  [Gamepad2,"Games & AI","Unity, Godot, Unreal Engine 5, utility AI, pathfinding, AI-assisted development"],
  [Database,"Data & cloud","MySQL, Elasticsearch, Amazon RDS, Google App Engine"]
];

export function AboutSection() {
  return <section id="about" className="wrap section about">
    <h2>About <span>me</span></h2>
    <div>
      <p>I’m Jiayuan (Jarvin) Fu, a software engineer based in Los Angeles. I’m interested in how people work with software, especially when they’re building games.</p>
      <p>At Raddan Studio, that means giving designers control over how a character moves and helping developers change one mechanic without breaking another. I bring the same approach to web applications, from search and recommendations to the APIs behind them.</p>
      <a className="text-link" href={import.meta.env.BASE_URL+"Jiayuan_Fu_2026_Resume.pdf"} target="_blank" rel="noopener noreferrer"><FileText size={17}/>View résumé <ArrowUpRight size={16}/></a>
    </div>
  </section>
}

export function Experience() {
  return <section id="experience" className="wrap section">
    <h2>Work <span>experience</span></h2>
    <div className="timeline">
      {jobs.map(({company,job,time,points,logo})=><article key={company}>
        <div className={"emblem "+logo} aria-hidden="true">{logo==="raddan"?<img src={import.meta.env.BASE_URL+"Logo_RaddanStudio_01.webp"} alt="" />:logo}</div>
        <div>
          <div className="job-heading"><h3>{company}</h3><span className="date">{time}</span></div>
          <p className="job">{job}</p>
          <ul>{points.map(point=><li key={point}>{point}</li>)}</ul>
          {logo==="raddan"&&<a href="#projects" className="text-link">View gameplay demo <ArrowUpRight size={17}/></a>}
        </div>
      </article>)}
    </div>
  </section>
}

export function Background() {
  return <>
    <section id="skills" className="wrap section">
      <h2>Technical <span>skills</span></h2>
      <div className="skill-grid">{skills.map(([icon,name,items])=><div key={name}>
        {createElement(icon,{size:21})}<div><h3>{name}</h3><p>{items}</p></div>
      </div>)}</div>
    </section>
    <section id="education" className="wrap section">
      <h2>Education</h2>
      <div className="schools">
        <article><div className="school-mark usc">USC</div><div>
          <p className="date">Dec 2023 – Feb 2026</p><h3>University of Southern California</h3><p>M.S. in Computer Science</p>
        </div></article>
        <article><div className="school-mark ucsd">UCSD</div><div>
          <p className="date">Sep 2019 – Jun 2023</p><h3>University of California, San Diego</h3><p>B.S. in Computer Science and Mathematics<br/>Minor in Data Science</p>
        </div></article>
      </div>
    </section>
  </>
}
