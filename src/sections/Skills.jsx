import { motion } from "framer-motion";
import {
  FiCode, FiLayout, FiServer, FiDatabase, FiCheckSquare, FiCloud, FiTool,
} from "react-icons/fi";
import { skills } from "../data/resumeData";
import "./Skills.css";

const categoryIcons = {
  Languages:  FiCode,
  Frontend:   FiLayout,
  Backend:    FiServer,
  Database:   FiDatabase,
  Testing:    FiCheckSquare,
  Cloud:      FiCloud,
  Tools:      FiTool,
};

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-sub">
            A snapshot of the languages, frameworks, and tools I use to build secure,
            production-ready applications end to end.
          </p>
        </motion.div>

        <motion.div
          className="skills__grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skills.map((group) => {
            const Icon = categoryIcons[group.category] || FiCode;
            return (
              <motion.div
                className="card card--hover skills__card"
                key={group.category}
                variants={cardVariants}
              >
                <div className="skills__card-head">
                  <span className="skills__card-icon">
                    <Icon size={16} />
                  </span>
                  <h3 className="skills__card-title">{group.category}</h3>
                </div>

                <ul className="skills__list">
                  {group.items.map((skill) => (
                    <li className="skills__item" key={skill.name}>
                      <div className="skills__item-head">
                        <span className="skills__item-name">{skill.name}</span>
                        <span className="skills__item-level">{skill.level}%</span>
                      </div>
                      <div className="skills__bar-track">
                        <motion.div
                          className="skills__bar-fill"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, amount: 0.5 }}
                          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
