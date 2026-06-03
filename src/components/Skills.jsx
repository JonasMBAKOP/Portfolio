import { skills } from "../data/portfolioData";

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-10">
          Compétences
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          {skills.map((skill) => (
            <div
              key={skill}
              className="glass p-5 rounded-xl text-center hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;