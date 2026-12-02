import React from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Sparkles, ExternalLink, Download, Cpu, BrainCircuit, Code2, Database, GraduationCap, Award } from 'lucide-react'
import Navbar from './components/Navbar'
import Scene from './components/Scene'
import { profile, skillGroups, projects, internships, education, workshops, softSkills } from './data'

const fade = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.65 } } }
const icons = [Code2, BrainCircuit, Database, Cpu]

function SectionHeading({ eyebrow, title, text }) {
  return <motion.div variants={fade} className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</motion.div>
}

function App() {
  return (
    <div className="app">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <Navbar />
      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-copy">
            <motion.div initial="hidden" animate="show" variants={fade}>
              <div className="status"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>S. <span>Pranavika</span></h1>
              <h2>Building at the intersection of <em>AI</em> & software.</h2>
              <p className="hero-description">An Artificial Intelligence and Data Science student exploring Machine Learning, Generative AI, and Python-powered applications.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-ghost" href="#contact">Get in touch</a>
              </div>
              <div className="hero-meta"><span><MapPin size={14} /> {profile.location}</span><span><Sparkles size={14} /> AI & Data Science</span></div>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .86 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            <div className="visual-label label-top"><span>FIG. 01</span> NEURAL INTERFACE</div>
            <Scene />
            <div className="orbit-tag tag-ai"><BrainCircuit size={15} /> ARTIFICIAL INTELLIGENCE</div>
            <div className="orbit-tag tag-code"><Code2 size={15} /> PYTHON DEVELOPER</div>
            <div className="visual-caption">Curiosity → Experiments → Solutions</div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="about section-pad" id="about">
          <SectionHeading eyebrow="01 / ABOUT" title={<>A curious mind.<br /><span className="gradient-text">A builder's mindset.</span></>} />
          <div className="about-grid">
            <div className="about-lead"><span className="big-quote">“</span><p>{profile.summary}</p></div>
            <div className="about-facts">
              <div className="fact"><span className="fact-number">9.3</span><span>CGPA / 10</span><small>Artificial Intelligence & Data Science</small></div>
              <div className="fact"><span className="fact-number">06</span><span>INTERNSHIP ROLES</span><small>AI, cloud, SQL & full-stack exposure</small></div>
              <div className="fact"><span className="fact-number">03</span><span>FEATURED PROJECTS</span><small>Practical problem-solving work</small></div>
            </div>
          </div>
        </section>

        <section className="skills section-pad" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title={<>Technologies I work <span className="gradient-text">with.</span></>} text="A growing toolkit across intelligent systems, data, and web application development." />
          <div className="skill-grid">
            {skillGroups.map((group, i) => {
              const Icon = icons[i]
              return <motion.article variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }} className="skill-card" key={group.title}>
                <div className="skill-icon"><Icon size={21} /></div><span className="card-index">0{i + 1}</span>
                <h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.article>
            })}
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <SectionHeading eyebrow="03 / EXPERIENCE" title={<>Learning by <span className="gradient-text">building.</span></>} text="Internship experiences and technical exposure from my learning journey." />
          <div className="timeline">
            {internships.map((item, i) => <motion.div className="timeline-item" key={`${item.company}-${item.role}`} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="timeline-marker">{String(i + 1).padStart(2, '0')}</div>
              <div className="timeline-content"><div className="timeline-top"><h3>{item.company}</h3><span>INTERNSHIP</span></div><h4>{item.role}</h4><p>{item.detail}</p></div>
            </motion.div>)}
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <SectionHeading eyebrow="04 / SELECTED WORK" title={<>Ideas turned into <span className="gradient-text">projects.</span></>} text="A selection of projects from AI, student decision support, and database-backed application development." />
          <div className="project-grid">
            {projects.map((project, i) => <motion.article className={`project-card ${project.accent}`} key={project.number} variants={fade} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <div className="project-top"><span>PROJECT / {project.number}</span><span className="project-arrow"><ArrowUpRight size={19} /></span></div>
              <div className="project-art"><div className="project-orb">{project.mark}</div><div className="art-ring ring-a" /><div className="art-ring ring-b" /><span className="art-cross">✳</span></div>
              <div className="project-info"><span className="project-subtitle">{project.subtitle}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
            </motion.article>)}
          </div>
        </section>

        <section className="education section-pad" id="education">
          <SectionHeading eyebrow="05 / EDUCATION & MORE" title={<>The foundation behind <span className="gradient-text">the work.</span></>} />
          <div className="education-grid">
            <div className="education-list">{education.map(item => <div className="education-card" key={item.course}><GraduationCap size={22} /><div><h3>{item.course}</h3><p>{item.institution}</p><span>{item.score} · {item.year}</span></div></div>)}</div>
            <div className="extras-card"><Award size={23} /><h3>Workshops</h3>{workshops.map(w => <p className="extra-line" key={w}>{w}</p>)}<div className="extra-divider" /><h3>Soft skills</h3><div className="skill-tags">{softSkills.map(s => <span key={s}>{s}</span>)}</div></div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />
            <span className="eyebrow">06 / CONTACT</span>
            <h2>Have an idea?<br /><span className="gradient-text">Let's build it.</span></h2>
            <p>I'm interested in opportunities to learn, collaborate, and contribute to meaningful technology projects.</p>
            <a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}>Start a conversation <ArrowUpRight size={17} /></a>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
              <a href={`tel:${profile.phone}`}><Phone size={16} />{profile.phone}</a>
              <span><MapPin size={16} />{profile.location}</span>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">P.</span><span>PRANAVIKA<span className="brand-dot">_</span></span></a><span>Designed & built with curiosity · © {new Date().getFullYear()}</span><div className="socials"><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17} /></a></div></footer>
    </div>
  )
}

export default App
