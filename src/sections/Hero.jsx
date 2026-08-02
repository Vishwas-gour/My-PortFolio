import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiCode, FiMail, FiArrowDown } from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";
import { profile } from "../data/resumeData";
import profilePhoto from "../assets/profile.jpg";
import EditorPanel from "../components/EditorPanel";
import "./Hero.css";

const socialLinks = [
  { icon: FiGithub,   href: profile.socials.github,   label: "GitHub" },
  { icon: FiLinkedin, href: profile.socials.linkedin,  label: "LinkedIn" },
  { icon: SiLeetcode, href: profile.socials.leetcode,  label: "LeetCode" },
  { icon: FiCode,     href: profile.socials.gfg,       label: "GeeksforGeeks" },
];

/* ── animation variants ── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const socialContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.55 } },
};

const socialItem = {
  hidden: { opacity: 0, scale: 0.6 },
  show:   { opacity: 1, scale: 1, transition: { duration: 0.35, ease: "backOut" } },
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        {/* ── Left copy ── */}
        <div className="hero__copy">

          {/* Profile photo */}
          <motion.div
            className="hero__avatar-wrap"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src={profilePhoto}
              alt="Vishwas Gour — profile photo"
              className="hero__avatar-img"
              draggable={false}
            />
            <span className="hero__avatar-ring" aria-hidden="true" />
          </motion.div>

          <motion.div
            className="eyebrow"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            Available for full-time roles
          </motion.div>

          <motion.h1
            className="hero__name"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
          >
            {profile.name}
          </motion.h1>

          <motion.p
            className="hero__title"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
          >
            {profile.title}
          </motion.p>

          <motion.p
            className="hero__tagline"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            className="hero__cta"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
          >
            <a href="/resume.pdf" download className="btn btn--primary">
              Download Resume
            </a>
            <a href="#contact" className="btn btn--ghost">
              <FiMail size={15} /> Contact Me
            </a>
          </motion.div>

          <motion.div
            className="hero__socials"
            variants={socialContainer}
            initial="hidden"
            animate="show"
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-btn"
                aria-label={label}
                variants={socialItem}
                whileHover={{ y: -3, scale: 1.12 }}
                whileTap={{ scale: 0.92 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* ── Right editor panel ── */}
        <motion.div
          className="hero__panel-wrap"
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <EditorPanel />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll-cue"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{ opacity: { delay: 1.2, duration: 0.5 }, y: { delay: 1.4, duration: 1.6, repeat: Infinity, ease: "easeInOut" } }}
      >
        <FiArrowDown size={16} />
      </motion.a>
    </section>
  );
}
