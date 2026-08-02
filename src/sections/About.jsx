import { motion } from "framer-motion";
import { FiMapPin, FiBriefcase, FiClock, FiBookOpen, FiMail, FiCheckCircle } from "react-icons/fi";
import { profile } from "../data/resumeData";
import profilePhoto from "../assets/profile.jpg";
import "./About.css";

const infoItems = [
  { icon: FiMapPin,       label: "Location",         value: profile.location },
  { icon: FiBriefcase,    label: "Current Position",  value: profile.currentPosition },
  { icon: FiClock,        label: "Experience",        value: profile.experienceYears },
  { icon: FiBookOpen,     label: "Degree",            value: profile.degree },
  { icon: FiMail,         label: "Email",             value: profile.email },
  { icon: FiCheckCircle,  label: "Availability",      value: profile.availability },
];

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const listItem = {
  hidden: { opacity: 0, x: -16 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">About</span>
          <h2 className="section-title">A backend-minded engineer who ships full stack</h2>
        </motion.div>

        <div className="about__grid">

          {/* Photo + copy side */}
          <div className="about__left">
            <motion.div
              className="about__photo-wrap"
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={profilePhoto}
                alt="Vishwas Gour"
                className="about__photo"
                draggable={false}
              />
            </motion.div>

            <motion.div
              className="about__copy"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <p className="about__summary">{profile.summary}</p>
              <p className="about__summary about__summary--secondary">
                Outside of shipped projects, I spend time on —{" "}
                {profile.interests.join(", ")}.
              </p>

              <div className="about__interests">
                {profile.interests.map((interest) => (
                  <span className="tag" key={interest}>{interest}</span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick info card */}
          <motion.aside
            className="card about__quickinfo"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.14 }}
          >
            <h3 className="about__quickinfo-title">Quick Info</h3>
            <motion.ul
              className="about__info-list"
              variants={listVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {infoItems.map(({ icon: Icon, label, value }) => (
                <motion.li className="about__info-item" key={label} variants={listItem}>
                  <span className="about__info-icon">
                    <Icon size={14} />
                  </span>
                  <span>
                    <span className="about__info-label">{label}</span>
                    <span className="about__info-value">{value}</span>
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
