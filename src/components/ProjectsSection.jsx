import { useEffect, useRef, useState } from "react";
import { Footprints, Pause, Play, Swords, MapPin, Tv, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const clips = [
  {
    id: "movement",
    label: "Movement",
    icon: Footprints,
  },
  {
    id: "combat",
    label: "Combat",
    icon: Swords,
  },
];

const jumpNames = ["Single jump", "Double jump", "Triple jump", "Quadruple jump"];

function GameplayPreview({ name, alt, paused, onPauseChange }) {
  const video = useRef(null);
  const [failed, setFailed] = useState(false);
  const path = import.meta.env.BASE_URL + "raddan/" + name;

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) {
        element.play().catch((error) => {
          if (error.name === "NotAllowedError") onPauseChange(true);
        });
      } else {
        element.pause();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [paused, onPauseChange]);

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-950 shadow-xl shadow-indigo-950/15 [image-rendering:pixelated]">
      {failed ? (
        <img src={path + ".png"} alt={alt} className="w-full aspect-video" />
      ) : (
        <>
          <video
            ref={video}
            className="block aspect-video w-full"
            src={path + ".webm"}
            poster={path + ".png"}
            muted loop playsInline preload="none"
            aria-label={alt}
            onError={() => setFailed(true)}
          />
          <button
            type="button"
            className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full border border-white/30 bg-slate-950/70 text-white hover:bg-slate-950 focus-visible:outline-2 cursor-pointer"
            aria-label={paused ? "Play preview" : "Pause preview"}
            onClick={() => onPauseChange(!paused)}
          >
            {paused ? <Play size={17} fill="currentColor" /> : <Pause size={17} fill="currentColor" />}
          </button>
        </>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const [active, setActive] = useState(clips[0]);
  const [engine, setEngine] = useState("Godot 4");
  const [airJumps, setAirJumps] = useState(1);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const movement = active.id === "movement";
  const unity = engine === "Unity 6";
  const name = (unity ? "unity-" : "") + active.id + (movement && airJumps !== 1 ? "-" + airJumps : "");
  const alt = movement
    ? jumpNames[airJumps] + " followed by a midair dash across a gap."
    : "The knight parries once, lands a perfect parry on the next attack and counters with three strikes.";

  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap section">
      <div>
        <h2 id="projects-title">
          Selected <span>projects</span>
        </h2>
        <article className="demo grid gap-6 text-left lg:grid-cols-[1.4fr_1fr] lg:gap-x-12 lg:gap-y-5">
          <div className="lg:col-start-2 lg:self-end">
            <p className="eyebrow">Raddan Studio</p>
            <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">2D Movement &amp; Combat</h3>
            <p className="mt-4 leading-relaxed text-foreground/80">
              I built a reusable controller for 2D Metroidvania and Soulslike games in Godot 4 and Unity 6.
              Developers can tune jumps, dashes and parry timing in either engine’s Inspector.
            </p>
            <div className="mt-6 flex gap-2" role="group" aria-label="Gameplay clips">
              {clips.map((clip) => (
                <button
                  type="button"
                  key={clip.id}
                  aria-pressed={active === clip}
                  onClick={() => setActive(clip)}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer",
                    active === clip
                      ? "border-transparent bg-primary text-primary-foreground"
                      : "border-primary/40 hover:bg-primary/10"
                  )}
                >
                  <clip.icon size={17} aria-hidden="true" />
                  {clip.label}
                </button>
              ))}
            </div>
          </div>
          <figure className="lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center">
            <figcaption className="mb-3 flex items-center justify-between gap-3">
              <div role="group" aria-label="Demo engine" className="flex gap-4">
                {["Godot 4", "Unity 6"].map((label) => (
                  <button key={label} type="button" aria-pressed={engine === label}
                    className={cn("cursor-pointer border-b-2 py-2 text-sm font-semibold hover:text-primary",
                      engine === label ? "border-primary" : "border-transparent text-foreground/65")}
                    onClick={() => setEngine(label)}>
                    {label}
                  </button>
                ))}
              </div>
              <span className="text-right text-xs text-foreground/70" aria-live="polite">
                {unity ? "C# replay · offline render" : "Godot capture"}
              </span>
            </figcaption>
            <GameplayPreview key={name} name={name} alt={alt} paused={paused} onPauseChange={setPaused} />
          </figure>
          <div className="lg:col-start-2 lg:min-h-36">
            {movement ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 id="jump-count" className="font-semibold">Air jumps</h4>
                  <div role="group" aria-labelledby="jump-count" className="flex gap-1">
                    {jumpNames.map((label, count) => (
                      <button key={label} type="button" aria-pressed={airJumps === count}
                        aria-label={count + " air jumps, " + label}
                        onClick={() => setAirJumps(count)}
                        className={cn("size-10 rounded-lg border font-semibold cursor-pointer",
                          airJumps === count ? "bg-primary/15 border-primary" : "hover:bg-primary/10")}>
                        {count}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="mt-3 leading-relaxed text-foreground/80" aria-live="polite">
                  <strong>{jumpNames[airJumps]}.</strong>{" "}
                  {airJumps === 0 ? "The player jumps once from the ground." :
                    "Each blue ring marks an extra jump before landing."} The air dash is independent of the jump limit.
                </p>
              </>
            ) : (
              <>
                <h4 className="font-semibold">Perfect parry</h4>
                <p className="mt-2 leading-relaxed text-foreground/80">
                  Watch the second strike. Parrying within 80 ms of impact stuns the guard for 1.3 seconds,
                  giving the player time for a three-hit counterattack.
                </p>
              </>
            )}
          </div>
        </article>
        <div className="web-projects">
          <article>
            <div className="job-heading"><MapPin/><span className="date">Apr – Aug 2024</span></div>
            <h3>SpotStay</h3>
            <p>I built a rental platform where hosts manage listings and travelers find and reserve stays. Elasticsearch indexes listing locations for nearby searches, and Spring Security handles token authentication.</p>
            <div className="flow" aria-label="Search architecture"><span>React</span><ArrowRight/><span>Spring Boot</span><ArrowRight/><span>Elasticsearch</span></div>
            <p className="infra">Backend deployed on Google App Engine</p>
          </article>
          <article>
            <div className="job-heading"><Tv/><span className="date">Jan 2023</span></div>
            <h3>Twitch 2.0</h3>
            <p>I built a personalized discovery app using the Twitch API. Viewers can search for content and save favorites. The recommendation engine uses both signals to suggest what to watch next.</p>
            <div className="flow" aria-label="Application architecture"><span>React</span><ArrowRight/><span>Spring Boot</span><ArrowRight/><span>MySQL</span></div>
            <p className="infra">User preferences stored on Amazon RDS</p>
          </article>
        </div>
      </div>
    </section>
  );
}
