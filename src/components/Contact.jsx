import { useRef } from "react";
import emailjs from "emailjs-com";
import toast from "react-hot-toast";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "SERVICE_ID",
        "TEMPLATE_ID",
        form.current,
        "PUBLIC_KEY"
      )
      .then(() => {
        toast.success("Message envoyé");
        form.current.reset();
      })
      .catch(() => {
        toast.error("Erreur");
      });
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-4xl mx-auto">

        <h2 className="text-4xl font-bold mb-10">
          Contact
        </h2>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="glass p-8 rounded-2xl"
        >
          <div className="grid gap-6">

            <input
              type="text"
              name="name"
              placeholder="Nom"
              required
              className="bg-slate-900 p-4 rounded"
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="bg-slate-900 p-4 rounded"
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Message"
              required
              className="bg-slate-900 p-4 rounded"
            />

            <button
              className="bg-blue-500 py-4 rounded-lg"
            >
              Envoyer
            </button>

          </div>
        </form>

      </div>
    </section>
  );
}

export default Contact;