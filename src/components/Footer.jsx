import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-slate-800 py-10">

      <div className="max-w-6xl mx-auto px-6">

        <div className="flex justify-center gap-8 mb-6">

          <a
            href="https://github.com/JonasMBAKOP"
            target="_blank"
          >
            <FaGithub size={28} />
          </a>

          <a href="#">
            <FaLinkedin size={28} />
          </a>

          <a href="mailto:mbakopcartel@gmail.com">
            <FaEnvelope size={28} />
          </a>

          <a
            href="https://wa.me/237658727310"
            target="_blank"
          >
            <FaWhatsapp size={28} />
          </a>

        </div>

        <p className="text-center text-slate-400">
          © 2026 MBAKOP AMBROISE CARTEL
        </p>

      </div>

    </footer>
  );
}

export default Footer;