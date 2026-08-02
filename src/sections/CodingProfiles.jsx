import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiGlobe, FiArrowUpRight } from "react-icons/fi";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { codingProfiles } from "../data/resumeData";
import "./CodingProfiles.css";

const platformIcons = {
  LeetCode:     SiLeetcode,
  GeeksforGeeks: SiGeeksforgeeks,
  GitHub:       FiGithub,
  LinkedIn:     FiLinkedin,
  Portfolio:    FiGlobe,
};

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  show:   { opacity: 1, y: 0,  scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="section section--tight coding-profiles">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
        >
          <span className="eyebrow">Profiles</span>
          <h2 className="section-title">Coding Profiles</h2>
        </motion.div>

        <motion.div
          className="cp__grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {codingProfiles.map((p) => {
            const Icon = platformIcons[p.platform] || FiGlobe;
            return (
              <motion.a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card--hover cp__card"
                key={p.platform}
                variants={cardVariants}
                whileHover={{ y: -4 }}
              >
                <span className="cp__icon">
                  <Icon size={20} />
                </span>
                <span className="cp__platform">{p.platform}</span>
                <span className="cp__stat">{p.stat}</span>
                <FiArrowUpRight className="cp__arrow" size={15} />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
