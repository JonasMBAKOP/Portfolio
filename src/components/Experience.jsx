import { experiences } from "../data/portfolioData";

function Experience() {
  return (
    <section
      id="experience"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-10">
          Expériences
        </h2>

        <div className="space-y-6">

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass p-6 rounded-xl"
            >
              <h3 className="font-bold text-xl">
                {exp.role}
              </h3>

              <p className="text-blue-400">
                {exp.company}
              </p>

              <p className="text-slate-400">
                {exp.period}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;