import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck,
  Braces, Check, ChevronDown, Code2, Database, Globe2, Layers3,
  Linkedin, Mail, Menu, MessageCircle, MousePointer2, Radio, Send,
  Sparkles, X, Zap,
} from 'lucide-react'

const email = 'rohitraj914891@gmail.com'
const linkedin = 'https://www.linkedin.com/in/rohit-raj-981420357'
const roles = ['Full-Stack Developer', 'MERN Stack Developer', 'Java Developer', 'Problem Solver']

const projects = [
  {
    number: '01',
    name: 'CampusOS',
    category: 'UNIVERSITY SUPER APP',
    description: 'One connected space for campus life. A university platform concept bringing learning, communication, and community into one experience.',
    status: 'IN DEVELOPMENT',
    accent: 'lime',
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'Docker'],
    features: ['Student & course workflows', 'Campus community tools', 'AI-assisted study concept'],
    visual: 'campus',
  },
  {
    number: '02',
    name: 'LumaChat',
    category: 'REAL-TIME COMMUNICATION',
    description: 'A modern messaging experience built around meaningful connection, secure access, and real-time presence.',
    status: 'FEATURED PROJECT',
    accent: 'violet',
    stack: ['React', 'Express', 'MongoDB', 'WebRTC', 'JWT'],
    features: ['Live messaging & presence', 'Voice and video calling', 'Media sharing & reactions'],
    visual: 'chat',
  },
  {
    number: '03',
    name: 'Firebase Chat',
    category: 'REAL-TIME WEB APP',
    description: 'A work-in-progress chat application exploring responsive interfaces and real-time messaging with Firebase.',
    status: 'WORK IN PROGRESS',
    accent: 'blue',
    stack: ['React', 'Firebase', 'JavaScript', 'CSS'],
    features: ['Firebase authentication', 'Real-time messages', 'Responsive interface'],
    visual: 'firebase',
  },
  {
    number: '04',
    name: 'Orbit API Workbench',
    category: 'DEVELOPER TOOL · INTERFACE CONCEPT',
    description: 'A self-initiated interface study for a calmer API workspace. This is a visual concept, not a released product.',
    status: 'CONCEPT STUDY',
    accent: 'orbit',
    stack: ['React UI Study', 'API UX', 'Product Concept'],
    features: ['Request and response layout study', 'Clear status feedback concept', 'Developer-focused workspace'],
    visual: 'orbit',
  },
  {
    number: '05',
    name: 'MUSE — Daily Rhythm',
    category: 'WELLNESS · PRODUCT CONCEPT',
    description: 'A playful visual exploration of gentle habit tracking—designed to make small routines feel encouraging, not demanding.',
    status: 'CONCEPT STUDY',
    accent: 'muse',
    stack: ['Interface Study', 'Responsive UI', 'Product Concept'],
    features: ['Weekly rhythm visualization', 'Soft progress feedback concept', 'Warm, accessible color system'],
    visual: 'muse',
  },
]

const skills = [
  { title: 'Frontend', icon: Code2, skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'Responsive Design'] },
  { title: 'Backend', icon: Braces, skills: ['Node.js', 'Express.js', 'Java', 'REST APIs', 'JWT Authentication'] },
  { title: 'Data & Real-time', icon: Database, skills: ['MongoDB', 'Firebase', 'Socket.IO', 'WebRTC', 'Real-Time Messaging'] },
  { title: 'Tools & Foundations', icon: Layers3, skills: ['Git & GitHub', 'Docker', 'XAMPP', 'Cybersecurity', 'Problem Solving', 'DSA'] },
]

const experience = [
  {
    role: 'Java Software Engineer Intern',
    company: 'Decodelabs',
    date: 'INTERNSHIP',
    mode: 'Remote',
    color: 'lime',
    details: ['Collaborating on backend development using Java', 'Building maintainable software components', 'Growing practical problem-solving and teamwork skills'],
  },
  {
    role: 'Frontend Development Intern',
    company: 'Syntecxhub',
    date: 'APR 2026 — JUN 2026',
    mode: 'Remote',
    color: 'violet',
    details: ['Frontend development and website building', 'Responsive design for modern web experiences', 'Applying current frontend technologies'],
  },
  {
    role: 'Cybersecurity Virtual Experience',
    company: 'Deloitte · Forage',
    date: 'JAN 2026 — FEB 2026',
    mode: 'Virtual experience',
    color: 'blue',
    details: ['Completed a cybersecurity job simulation', 'Investigated web logs and assessed cyber risk', 'Practiced threat detection and incident analysis'],
  },
]

const certifications = [
  ['Deloitte Cyber Job Simulation', 'Forage', 'CYBERSECURITY'],
  ['Java Developer Internship', 'CodeAlpha', 'JAVA'],
  ['Java Programming Internship', 'Syntecxhub', 'JAVA'],
  ['Frontend Development Internship', 'Syntecxhub', 'FRONTEND'],
]

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reduce ? 0 : 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ index, eyebrow, title, highlight }) {
  return (
    <div className="section-heading">
      <div className="section-meta"><span>{index}</span><span className="meta-line" /><span>{eyebrow}</span></div>
      <h2>{title} {highlight && <em>{highlight}</em>}</h2>
    </div>
  )
}

function ProjectVisual({ type }) {
  if (type === 'campus') {
    return (
      <div className="visual-campus">
        <div className="campus-top"><span className="mini-logo"><span>c</span> campusOS</span><span className="avatar-stack"><i>R</i><i>A</i><i>+</i></span></div>
        <div className="campus-body">
          <div className="campus-side"><b /><b /><b /><b /></div>
          <div className="campus-content">
            <div className="campus-greeting"><small>MONDAY, OCTOBER 21</small><strong>Good morning, Alex <span>✳</span></strong></div>
            <div className="campus-stats"><div><small>THIS WEEK</small><strong>4 classes</strong><i>↗ 2 more than last week</i></div><div><small>UP NEXT</small><strong>Design systems</strong><i>10:30 AM · Room 204</i></div></div>
            <div className="campus-schedule"><div><small>YOUR SCHEDULE</small><span>VIEW ALL ↗</span></div><b><i>09:00</i><span className="schedule-dot" />Human Computer Interaction <em>Room 101</em></b><b><i>10:30</i><span className="schedule-dot violet-dot" />Design Systems <em>Room 204</em></b></div>
          </div>
        </div>
      </div>
    )
  }
  if (type === 'chat') {
    return (
      <div className="visual-chat">
        <aside className="chat-rail"><div className="chat-brand">l.</div><div className="rail-active"><MessageCircle size={16} /></div><div><Radio size={16} /></div><div className="rail-bottom">RR</div></aside>
        <aside className="chat-list"><div className="chat-list-head"><span>Messages</span><span>＋</span></div><div className="chat-search">⌕ &nbsp; Search conversations</div>
          {[['AS','Amelia Stone','That sounds perfect!','2m','active'],['JD','James Davis','Sent you a photo','18m',''],['MK','Maya Kim','Voice message','1h',''],['OL','Oliver Lee','See you tomorrow','3h','']].map(([initials, name, text, time, cls]) => <div key={name} className={`chat-person ${cls}`}><i>{initials}</i><span><b>{name}</b><small>{text}</small></span><em>{time}</em></div>)}
        </aside>
        <div className="chat-window"><header><i>AS</i><span><b>Amelia Stone</b><small><b /> Online now</small></span><div>⌕ &nbsp; ☎ &nbsp; ···</div></header>
          <div className="chat-date">TODAY, 10:42 AM</div><div className="bubble received">Hey! Did you get a chance to look at the new designs?</div><div className="bubble sent">Just went through them — the direction feels really good ✨</div><div className="bubble received">That sounds perfect! <small>10:46</small></div><div className="chat-compose"><span>Write a message...</span><b>↑</b></div>
        </div>
      </div>
    )
  }
  if (type === 'orbit') {
    return (
      <div className="visual-orbit">
        <div className="orbit-toolbar"><span className="orbit-brand"><i>◎</i> ORBIT</span><span>PERSONAL WORKSPACE <b>•••</b></span></div>
        <div className="orbit-app">
          <aside className="orbit-rail"><b>⌂</b><i>▤</i><i>◈</i><i>⚙</i><small>RR</small></aside>
          <div className="orbit-main">
            <div className="orbit-greeting"><small>MONDAY, 09:41 AM</small><strong>A clearer view of your APIs.</strong></div>
            <div className="orbit-request"><b>GET</b><span>api.example.dev/v1/projects</span><i>Send <ArrowUpRight size={10} /></i></div>
            <div className="orbit-response"><header><b>RESPONSE</b><span><i /> 200 OK <em>· 128 ms</em></span></header><pre><i>1</i> {'{'}<br /><i>2</i> &nbsp; <b>"projects"</b>: [<br /><i>3</i> &nbsp; &nbsp; {'{'} <b>"name"</b>: <em>"CampusOS"</em> {'}'}<br /><i>4</i> &nbsp; ]<br /><i>5</i> {'}'}</pre></div>
            <div className="orbit-foot"><span>LAST REQUEST <b>Just now</b></span><span>ENVIRONMENT <b>Development</b></span></div>
          </div>
        </div>
      </div>
    )
  }
  if (type === 'muse') {
    return (
      <div className="visual-muse">
        <div className="muse-spark muse-spark-one">✳</div><div className="muse-spark muse-spark-two">✦</div>
        <div className="muse-card">
          <div className="muse-top"><span><i>m</i> muse</span><b>MONDAY, OCTOBER 21 <em>↗</em></b></div>
          <div className="muse-title"><small>A LITTLE PROGRESS, EVERY DAY</small><strong>Find your own<br /><i>kind of rhythm.</i></strong></div>
          <div className="muse-week"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span><b>✳</b><b>✳</b><b>✳</b><b>·</b><b>·</b><b>·</b><b>·</b></div>
          <div className="muse-habits"><div><i className="habit-sun">☼</i><span><b>Morning pages</b><small>8 MIN · JUST FOR YOU</small></span><em>✓</em></div><div><i className="habit-wave">≈</i><span><b>Get outside</b><small>A LITTLE FRESH AIR</small></span><em>↗</em></div></div>
        </div>
        <span className="muse-caption">A GENTLER KIND OF PRODUCTIVITY</span>
      </div>
    )
  }
  return (
    <div className="visual-firebase">
      <div className="firebase-glow" />
      <div className="firebase-mark">✦</div>
      <div className="firebase-window"><div className="firebase-head"><span>● ● ●</span><b>Firebase Chat</b><span>↗</span></div>
        <div className="firebase-online"><i /> Online now <span>•••</span></div>
        <div className="firebase-msg left-msg"><i>J</i><span>Hey! Are we still on for later?<small>10:42 AM</small></span></div>
        <div className="firebase-msg right-msg"><span>Absolutely — see you soon!<small>10:43 AM</small></span></div>
        <div className="firebase-input">Type a message... <b>↑</b></div>
      </div>
      <span className="firebase-label">REAL-TIME, MADE HUMAN.</span>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [cursor, setCursor] = useState({ x: -100, y: -100 })
  const reduce = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((value) => (value + 1) % roles.length), 2600)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (reduce) return undefined
    const move = (event) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduce])

  const closeMenu = () => setMenuOpen(false)
  const handleHeroPointerMove = (event) => {
    if (reduce) return
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(data.get('subject'))
    const body = encodeURIComponent(`Hi Rohit,\n\n${data.get('message')}\n\nFrom: ${data.get('name')}\nReply to: ${data.get('email')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <div className="noise" aria-hidden="true" />
      {!reduce && <div className="custom-cursor" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} aria-hidden="true"><MousePointer2 size={13} /></div>}
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Rohit Raj home"><span>R</span><i>.</i></a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {[['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Experience', '#experience']].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
        <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero" id="home" onPointerMove={handleHeroPointerMove}>
          <div className="hero-grid" />
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="hero-scanline" />
          <div className="hero-content">
            <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}><span className="availability-dot" /> OPEN TO OPPORTUNITIES <span className="availability-location">· KARACHI, PK</span></motion.div>
            <motion.p className="hero-greeting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>Hi, I’m <span>Rohit Raj</span></motion.p>
            <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              Building digital<br />experiences that <span className="hero-highlight">matter<span className="highlight-period">.</span></span>
            </motion.h1>
            <motion.div className="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
              <span className="role-line" /><span className="role-prefix">I’M A</span>
              <AnimatePresence mode="wait"><motion.span key={roleIndex} className="role-text" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>{roles[roleIndex]}</motion.span></AnimatePresence>
            </motion.div>
            <motion.p className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>Computer Science student and developer crafting scalable applications, real-time experiences, and thoughtful web products.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
              <a className="button button-primary magnetic" href="#projects">Explore my work <ArrowDownRight size={16} /></a>
              <a className="button button-quiet" href="#contact">Let’s connect <ArrowUpRight size={15} /></a>
            </motion.div>
            <motion.div className="hero-footnote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
              <div className="social-inline"><a href={linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={11} /></a><span>·</span><a href={`mailto:${email}`}>EMAIL <ArrowUpRight size={11} /></a></div>
              <span className="hero-index">SCROLL TO EXPLORE <ArrowDown size={12} /></span>
            </motion.div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.88, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <div className="orbit orbit-outer"><span className="orbit-point point-top" /><span className="orbit-point point-bottom" /></div>
            <div className="orbit orbit-inner" />
            <div className="hero-art-core"><div className="core-glow" /><div className="neon-planet"><span>RR</span><i /></div><div className="code-window"><div className="code-dots"><i /><i /><i /><span>rohit.js</span></div><div className="code-lines"><p><b>const</b> <span>developer</span> = {'{'}</p><p className="indent"><b>name:</b> <em>'Rohit Raj'</em>,</p><p className="indent"><b>focus:</b> <em>'building'</em>,</p><p className="indent"><b>stack:</b> [<i>'MERN'</i>, <i>'Java'</i>]</p><p>{'}'};</p><div className="code-cursor" /></div></div></div>
            <div className="float-chip chip-react"><span>⚛</span> REACT</div><div className="float-chip chip-java"><span>☕</span> JAVA</div><div className="float-chip chip-node"><span>⬡</span> NODE.JS</div>
            <div className="art-caption"><Sparkles size={13} /><span>IDEAS INTO INTERFACES</span></div>
          </motion.div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span /><ChevronDown size={14} /></a>
        </section>

        <div className="ticker" aria-label="Curious by default, building with intent, always learning">
          <div className="ticker-track" aria-hidden="true">{Array.from({ length: 2 }).map((_, loop) => <span className="ticker-group" key={loop}><b>CURIOUS BY DEFAULT</b><i>✳</i><b>BUILD WITH INTENT</b><i>✳</i><b>ALWAYS LEARNING</b><i>✳</i><b>MAKE IT MATTER</b><i>✳</i></span>)}</div>
        </div>

        <section className="about section-wrap" id="about">
          <Reveal><SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title="Curious mind." highlight="Builder’s heart." /></Reveal>
          <div className="about-layout">
            <Reveal className="about-intro">
              <p className="about-lead">I’m a developer who cares about the details <span>and the big picture.</span></p>
              <p>I’m Rohit Raj, a Computer Science student at DHA Suffa University and a passionate Full-Stack Developer. I work across the MERN stack, Java, backend development, and responsive web applications.</p>
              <p>I enjoy turning ideas into useful digital products — from real-time communication to authentication and university platforms. I’m always learning, sharpening my problem-solving, and exploring ways to build software that feels simple, secure, and human.</p>
              <a className="text-link" href={`mailto:${email}`}>A little more about working together <ArrowUpRight size={14} /></a>
            </Reveal>
            <Reveal className="about-aside" delay={0.12}>
              <div className="about-note"><span className="note-icon"><Zap size={15} /></span><span>MY APPROACH</span><p>Thoughtful engineering.<br />A little curiosity. A lot of care.</p></div>
              <div className="about-metrics"><div><strong>03<span>+</span></strong><small>MAJOR PROJECTS</small></div><div><strong>MERN</strong><small>STACK DEVELOPMENT</small></div><div><strong>JAVA</strong><small>PROGRAMMING</small></div><div><strong>BSCS</strong><small>STUDENT · DSU</small></div></div>
              <div className="about-stamp"><span>DSU</span><i>COMPUTER SCIENCE<br />STUDENT · 2024—</i></div>
            </Reveal>
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <Reveal><SectionHeading index="02" eyebrow="MY TOOLKIT" title="Tools for making" highlight="things happen." /></Reveal>
          <Reveal className="skills-intro"><p>From pixels to production — the technologies I reach for to make ideas real.</p><span><span className="availability-dot" /> ALWAYS LEARNING</span></Reveal>
          <div className="skill-grid">{skills.map((group, index) => {
            const Icon = group.icon
            return <Reveal key={group.title} delay={index * 0.07}><article className="skill-card"><div className="skill-card-head"><span className="skill-icon"><Icon size={17} /></span><span className="skill-count">0{index + 1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article></Reveal>
          })}</div>
        </section>

        <section className="projects section-wrap" id="projects">
          <Reveal><SectionHeading index="03" eyebrow="SELECTED WORK" title="A few things I’ve" highlight="been building." /></Reveal>
          <Reveal className="projects-intro"><p>Ideas in motion, each one a chance to make something better.</p><span>2024 — 2026 <ArrowDownRight size={13} /></span></Reveal>
          <div className="project-list">{projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 0.06}>
              <article className={`project-card project-${project.accent}`}>
                <div className="project-topline"><span>PROJECT / {project.number}</span><span className="project-status"><i />{project.status}</span></div>
                <div className="project-main">
                  <div className="project-copy"><span className="project-category">{project.category}</span><h3>{project.name}<span>{project.number === '01' ? '®' : '↗'}</span></h3><p>{project.description}</p>
                    <div className="project-features">{project.features.map((feature) => <span key={feature}><Check size={12} />{feature}</span>)}</div>
                    <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  </div>
                  <div className={`project-visual visual-${project.visual}`}><ProjectVisual type={project.visual} /></div>
                </div>
                <div className="project-bottom"><span>PRODUCT THINKING <i>·</i> FULL-STACK DEVELOPMENT</span><a href={`mailto:${email}?subject=${encodeURIComponent(`Tell me about ${project.name}`)}`}>LET’S TALK ABOUT IT <ArrowUpRight size={13} /></a></div>
              </article>
            </Reveal>
          ))}</div>
        </section>

        <section className="experience section-wrap" id="experience">
          <Reveal><SectionHeading index="04" eyebrow="WHERE I’VE BEEN" title="Learning by" highlight="doing." /></Reveal>
          <div className="experience-layout">
            <Reveal className="experience-side"><p>Every role is a new perspective. Here’s where I’ve been building my craft.</p><div className="experience-side-label"><span>CAREER TIMELINE</span><span>2024 — NOW</span></div></Reveal>
            <div className="timeline">{experience.map((item, index) => <Reveal key={item.company} delay={index * 0.09}><article className={`timeline-item timeline-${item.color}`}><div className="timeline-marker"><span /></div><div className="timeline-content"><div className="timeline-top"><span>{item.date}</span><span>{item.mode}</span></div><h3>{item.role}</h3><h4>{item.company}</h4><ul>{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></div></article></Reveal>)}</div>
          </div>
        </section>

        <section className="education section-wrap">
          <Reveal><div className="education-card"><div className="education-emblem"><span>DSU</span><i>EST. 2002</i></div><div className="education-copy"><div className="section-meta"><span>05</span><span className="meta-line" /><span>THE FOUNDATION</span></div><h2>Learning the <em>why.</em></h2><p>Bachelor of Science in Computer Science</p><h3>DHA Suffa University</h3><div className="education-tags"><span>2024 — PRESENT</span><span>DATA STRUCTURES & ALGORITHMS</span><span>SOFTWARE DEVELOPMENT</span></div></div><div className="education-orbit">01<br /><span>—</span><br />04</div></div></Reveal>
        </section>

        <section className="certifications section-wrap">
          <Reveal><div className="cert-heading"><div><div className="section-meta"><span>06</span><span className="meta-line" /><span>PROOF OF PRACTICE</span></div><h2>Milestones, <em>not just badges.</em></h2></div><p>Learning through doing, one opportunity at a time.</p></div></Reveal>
          <div className="cert-grid">{certifications.map(([name, issuer, type], index) => <Reveal key={name} delay={index * 0.05}><article className="cert-card"><div className="cert-top"><span>{type}</span><BadgeCheck size={16} /></div><h3>{name}</h3><div className="cert-bottom"><span>{issuer}</span><span>0{index + 1}</span></div></article></Reveal>)}</div>
        </section>

        <section className="contact section-wrap" id="contact">
          <Reveal><div className="contact-heading"><div className="section-meta"><span>07</span><span className="meta-line" /><span>YOUR TURN</span></div><h2>Have an idea?<br /><em>Let’s build something</em><br /><span className="contact-last">amazing<span>.</span></span></h2><p>Have a project in mind or looking for a developer? I’d love to connect.</p></div></Reveal>
          <div className="contact-layout">
            <Reveal className="contact-details">
              <span className="contact-label">SAY HELLO, ANY WAY YOU LIKE</span>
              <a className="contact-method" href={`mailto:${email}`}><span className="contact-method-icon"><Mail size={17} /></span><span><small>EMAIL ME</small><b>{email}</b></span><ArrowUpRight size={15} /></a>
              <a className="contact-method" href="tel:+923161062106"><span className="contact-method-icon"><MessageCircle size={17} /></span><span><small>GIVE ME A CALL</small><b>+92 316 1062106</b></span><ArrowUpRight size={15} /></a>
              <a className="contact-method" href={linkedin} target="_blank" rel="noreferrer"><span className="contact-method-icon"><Linkedin size={17} /></span><span><small>FIND ME ON LINKEDIN</small><b>Let’s connect professionally</b></span><ArrowUpRight size={15} /></a>
              <div className="contact-location"><Globe2 size={14} /><span>KARACHI, SINDH · PAKISTAN</span><i>PKT (UTC+5)</i></div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={0.1}>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-top"><span>OR SEND A NOTE</span><span><i /> TYPICALLY REPLY IN 1–2 DAYS</span></div>
                <label>Your name<input name="name" type="text" placeholder="How should I call you?" autoComplete="name" required maxLength={100} /></label>
                <label>Your email<input name="email" type="email" placeholder="you@company.com" autoComplete="email" required maxLength={254} /></label>
                <label>Subject<input name="subject" type="text" placeholder="What are we talking about?" required maxLength={150} /></label>
                <label>Your message<textarea name="message" rows="3" placeholder="Tell me a little about it..." required maxLength={3000} /></label>
                <button className="button button-primary form-submit" type="submit">Open email to send <Send size={14} /></button>
                <p className="form-note">Your email app will open with your message ready to send. Nothing is submitted to a server.</p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="footer-main"><a className="wordmark footer-mark" href="#home" aria-label="Back to top"><span>R</span><i>.</i></a><p>Designed &amp; built by Rohit Raj.<br /><span>Turning ideas into digital reality.</span></p><div className="footer-links"><a href={linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={11} /></a><a href={`mailto:${email}`}>EMAIL <ArrowUpRight size={11} /></a><a href="#projects">PROJECTS <ArrowUpRight size={11} /></a></div><a className="back-top" href="#home" aria-label="Back to top"><ArrowRight size={16} /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} ROHIT RAJ</span><span>MADE WITH INTENTION <span className="footer-heart">✳</span> IN KARACHI</span><span>AVAILABLE FOR OPPORTUNITIES</span></div>
      </footer>
    </>
  )
}

export default App
