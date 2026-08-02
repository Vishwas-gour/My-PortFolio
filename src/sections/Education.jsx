import { motion } from "framer-motion";
import { FiAward, FiCalendar } from "react-icons/fi";
import { education } from "../data/resumeData";
import "./Education.css";

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">Education</span>
          <h2 className="section-title">Academic Background</h2>
        </motion.div>

        <motion.div
          className="edu__grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {education.map((item) => (
            <motion.div
              className="card card--hover edu__card"
              key={item.degree}
              variants={cardVariants}
            >
              <span className="edu__icon">
                <FiAward size={16} />
              </span>
              <h3 className="edu__degree">{item.degree}</h3>
              <p className="edu__school">{item.school}</p>
              <div className="edu__meta">
                <span className="edu__meta-item">
                  <FiCalendar size={12} /> {item.duration}
                </span>
                {item.cgpa && <span className="tag">{item.cgpa}</span>}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
