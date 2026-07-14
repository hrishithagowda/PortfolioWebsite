function Projects() {

  const projects = [
  {
    title: "Portfolio Website",
    tech: "React, CSS, JavaScript",
    description: "A personal portfolio website built using React.",
    github: "#",
    demo: ""
  },
  {
    title: "Product Card",
    tech: "React, Node.js, API",
    description: "A responsive product card using React.",
    github: "https://github.com/hrishithagowda/Product-card",
    demo: ""
  }
];

  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>

      <div className="project-container">

        {projects.map((project) => (

          <div key={project.title} className="project-card">

            <h3>{project.title}</h3>

            <h4>{project.tech}</h4>

            <p>{project.description}</p>
<a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
>
  <button>GitHub</button>
</a>
{project.demo ? (
<a
  href={project.demo}
  target="_blank"
  rel="noopener noreferrer"
>
  <button>Live Demo</button>
</a>
) : (
  <button disabled> Demo Coming Soon</button>
)}

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;