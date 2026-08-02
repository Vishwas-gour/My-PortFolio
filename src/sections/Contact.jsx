import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend } from "react-icons/fi";
import { profile } from "../data/resumeData";
import "./Contact.css";

const contactDetails = [
  { icon: FiMail,     label: "Email",    value: profile.email,         href: `mailto:${profile.email}` },
  { icon: FiPhone,    label: "Phone",    value: profile.phone,         href: `tel:${profile.phone.replace(/[^+\d]/g, "")}` },
  { icon: FiMapPin,   label: "Location", value: profile.location,      href: null },
  { icon: FiGithub,   label: "GitHub",   value: "View profile",        href: profile.socials.github },
  { icon: FiLinkedin, label: "LinkedIn", value: "Connect",             href: profile.socials.linkedin },
];

const detailsVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const detailItem = {
  hidden: { opacity: 0, x: -18 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const fieldVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
};

const fieldItem = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire to EmailJS or Formspree
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let's build something together</h2>
          <p className="section-sub">
            {profile.availability}. Reach out directly or send a message below.
          </p>
        </motion.div>

        <div className="contact__grid">
          {/* Details list */}
          <motion.div
            className="contact__details"
            variants={detailsVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {contactDetails.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="contact__detail-icon">
                    <Icon size={16} />
                  </span>
                  <span>
                    <span className="contact__detail-label">{label}</span>
                    <span className="contact__detail-value">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <motion.a
                  className="card card--hover contact__detail"
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  key={label}
                  variants={detailItem}
                >
                  {content}
                </motion.a>
              ) : (
                <motion.div className="card contact__detail" key={label} variants={detailItem}>
                  {content}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Form */}
          <motion.form
            className="card contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <motion.div
              variants={fieldVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <motion.div className="contact__field-row" variants={fieldItem}>
                <div className="contact__field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name" name="name" type="text" required
                    value={form.name} onChange={handleChange}
                    placeholder="Your name"
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email" name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>
              </motion.div>

              <motion.div className="contact__field" variants={fieldItem}>
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject" name="subject" type="text" required
                  value={form.subject} onChange={handleChange}
                  placeholder="What's this about?"
                />
              </motion.div>

              <motion.div className="contact__field" variants={fieldItem}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message" name="message" rows={5} required
                  value={form.message} onChange={handleChange}
                  placeholder="Tell me a bit about the role or project..."
                />
              </motion.div>

              <motion.div variants={fieldItem}>
                <button type="submit" className="btn btn--primary contact__submit">
                  <FiSend size={14} /> Send Message
                </button>
              </motion.div>
            </motion.div>

            <p className="contact__status" role="status" aria-live="polite">
              {status === "sent" && "Thanks — your message has been noted. I'll get back to you soon."}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
