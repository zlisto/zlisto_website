import { Link } from "react-router-dom";
import { asset } from "../lib/asset";

const projects = [
  {
    to: "/arcade",
    tag: "Education",
    title: "Arcade of Alexandria",
    image: "assets/arcade/valence-forge.jpg",
    alt: "The Legend of Valence, a game in the Arcade of Alexandria",
    text: "An online library of educational video games built from course textbooks. AI agents read a book and turn its ideas into gameplay, so students play through the material instead of just reading it.",
    cta: "Explore the Arcade",
  },
  {
    to: "/metaverse",
    tag: "Open protocol",
    title: "Metaverse Web",
    image: "assets/metaverse/metaverse-square.png",
    alt: "Metaverse Square, the hub world of the Metaverse Web",
    text: "An open protocol for 3D worlds on the web: portals instead of links, a public registry, and a starter world any vibe coder can fork and connect.",
    cta: "Explore the Metaverse",
  },
];

export function ProjectsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="kicker">Built with AI</p>
          <h1>AI Projects</h1>
          <p className="page-lead">
            Things I build to show what AI makes possible: whole products designed, coded and shipped
            with AI agents.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="project-grid">
            {projects.map((p) => (
              <Link className="shot-card project-card" to={p.to} key={p.to}>
                <img src={asset(p.image)} alt={p.alt} loading="lazy" />
                <p className="kicker" style={{ margin: "0 0 0.35rem" }}>
                  {p.tag}
                </p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="btn btn-primary">{p.cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
