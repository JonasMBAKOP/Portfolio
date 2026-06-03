import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl font-bold mb-10"
        >
          À propos
        </motion.h2>

        <div className="glass p-8 rounded-2xl">
          <p className="leading-relaxed text-slate-300">
            Développeur Web Full Stack et Mobile passionné,
            actuellement étudiant en Informatique à
            l’Université de Douala.

            J'interviens sur des projets Flutter,
            React et Laravel tout en exerçant
            comme enseignant d'informatique.

            Mon objectif est de concevoir des
            applications modernes, robustes
            et orientées utilisateur.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;