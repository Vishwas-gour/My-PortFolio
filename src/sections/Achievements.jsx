import { motion } from "framer-motion";
import { achievements } from "../data/resumeData";
import Counter from "../components/Counter";
import "./Achievements.css";

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.94 },
  show:   { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Achievements() {
  return (
    <section className="section section--tight achievements">
      <div className="container">
        <motion.div
          className="achievements__grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {achievements.map((a) => (
            <motion.div
              className="card achievements__card"
              key={a.label}
              variants={cardVariants}
              whileHover={{ y: -5, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <span className="achievements__value">
                <Counter value={a.value} suffix={a.suffix} />
              </span>
              <span className="achievements__label">{a.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
