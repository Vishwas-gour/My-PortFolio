import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin, FiCalendar } from "react-icons/fi";
import { experience } from "../data/resumeData";
import "./Experience.css";

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -24 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const respVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const respItem = {
  hidden: { opacity: 0, x: -10 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">Where I've been building</h2>
        </motion.div>

        <motion.ol
          className="timeline"
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {experience.map((job) => (
            <motion.li
              className="timeline__item"
              key={job.company}
              variants={itemVariants}
            >
              <div className="timeline__marker">
                <FiBriefcase size={13} />
              </div>
              <div className="card card--hover timeline__card">
                <div className="timeline__card-head">
                  <div>
                    <h3 className="timeline__role">{job.role}</h3>
                    <p className="timeline__company">{job.company}</p>
                  </div>
                  <div className="timeline__meta">
                    <span className="timeline__meta-item">
                      <FiCalendar size={12} /> {job.duration}
                    </span>
                    <span className="timeline__meta-item">
                      <FiMapPin size={12} /> {job.location}
                    </span>
                  </div>
                </div>

                <motion.ul
                  className="timeline__responsibilities"
                  variants={respVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  {job.responsibilities.map((r, i) => (
                    <motion.li key={i} variants={respItem}>{r}</motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
