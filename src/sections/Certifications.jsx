import { motion } from "framer-motion";
import { FiAward } from "react-icons/fi";
import { certifications } from "../data/resumeData";
import "./Certifications.css";

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show:   { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } },
};

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">Certifications</span>
          <h2 className="section-title">Credentials &amp; Training</h2>
        </motion.div>

        <motion.div
          className="cert__grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {certifications.map((cert) => (
            <motion.div
              className="card card--hover cert__card"
              key={cert.name}
              variants={cardVariants}
            >
              <span className="cert__icon">
                <FiAward size={20} />
              </span>
              <div>
                <h3 className="cert__name">{cert.name}</h3>
                <p className="cert__org">{cert.organization}</p>
              </div>
              <span className="tag cert__year">{cert.year}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
