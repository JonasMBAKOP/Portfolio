import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { personalData } from "../data/portfolioData";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-400 mb-3">
            Bonjour, je suis
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            {personalData.name}
          </h1>

          <div className="text-2xl lg:text-4xl gradient-text font-bold mb-6">
            <TypeAnimation
              sequence={[
                "Développeur Flutter",
                2000,
                "Développeur Laravel",
                2000,
                "Développeur React",
                2000,
                "Développeur Mobile",
                2000
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="text-slate-400 max-w-xl leading-relaxed">
            Je développe des applications web et mobiles
            modernes, performantes et évolutives.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={personalData.cv}
              download
              className="bg-blue-500 px-6 py-3 rounded-lg"
            >
              Télécharger CV
            </a>

            <a
              href="#contact"
              className="border border-pink-500 px-6 py-3 rounded-lg"
            >
              Contact
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="w-80 h-80 rounded-full glass flex items-center justify-center text-slate-400">
            PHOTO
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;