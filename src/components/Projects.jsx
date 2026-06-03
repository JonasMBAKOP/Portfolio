import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold mb-10">
          Projets
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-bold mb-3">
                {project.title}
              </h3>

              <p className="text-slate-400 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-800 px-3 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  className="bg-blue-500 px-4 py-2 rounded"
                >
                  Github
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  className="bg-pink-500 px-4 py-2 rounded"
                >
                  Démo
                </a>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;