import { useEffect, useState } from 'react';
import { LazyMotion, domAnimation, m, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ArrowDown, Download, Github, Code2, Database, Layers3, Menu, X, MapPin, ShieldCheck, Calculator, GitBranch, Wrench } from 'lucide-react';

const resume = '/Saravanan_ES_Resume.pdf';
const email = 'iamsaravanandeveloper@gmail.com';
const skillRows = [
  ['01', 'Backend', 'Java', 'Spring Boot', 'Spring JDBC', 'REST APIs', 'Spring Security', 'JWT / RBAC'],
  ['02', 'Data', 'PostgreSQL', 'SQL', 'PL/pgSQL', 'Indexing', 'CTEs', 'JSONB', 'Transactions'],
  ['03', 'Frontend', 'React.js', 'JavaScript', 'Material UI', 'React Hook Form', 'HTML / CSS'],
  ['04', 'Tools', 'Git', 'Maven', 'Postman', 'Apache JMeter', 'pgAdmin', 'AWS S3 basics'],
];

function Reveal({ children, className = '' }) {
  const reduced = useReducedMotion();
  return <m.div className={className} initial={{ opacity: 0, y: reduced ? 0 : 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduced ? 0 : 0.45 }}>{children}</m.div>;
}

function PortfolioPage() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  const [metric, setMetric] = useState('API');
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-15% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    const onKey = e => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', onKey);
    return () => { observer.disconnect(); window.removeEventListener('keydown', onKey); };
  }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header"><nav className="container navigation" aria-label="Main navigation">
      <a className="wordmark" href="#home" aria-label="Saravanan home">se</a>
      <div className={`navigation-links ${menu ? 'is-open' : ''}`} id="navigation-links">{[['Project', 'work'], ['Experience', 'experience'], ['About', 'about']].map(([name, id]) => <a className={active === id ? 'is-active' : ''} aria-current={active === id ? 'location' : undefined} href={`#${id}`} key={id} onClick={() => setMenu(false)}>{name}</a>)}<a className="mobile-contact-link" href="#contact" onClick={() => setMenu(false)}>Get in touch <ArrowUpRight size={16} /></a></div>
      <div className="navigation-actions"><a className="header-resume" href={resume} download>Resume <Download size={15} /></a><a className="navigation-contact" href="#contact" onClick={() => setMenu(false)}>Get in touch <ArrowUpRight size={16} /></a><button className="menu-button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="navigation-links" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button></div>
    </nav></header>
    <main id="main">
      <section className="hero container" id="home">
        <Reveal className="hero-copy"><div className="eyebrow hero-location"><span className="status-dot" /> SOFTWARE DEVELOPER · CHENNAI, INDIA</div><h1>Saravanan<br /><span>E S<span className="name-period">.</span></span></h1><p className="hero-role">Java full stack developer.<br /><span>Backend is where I feel at home.</span></p><p className="hero-description">I build enterprise applications with Java, Spring Boot, and React, turning complex business requirements into reliable software.</p><div className="hero-actions"><a className="button button-dark" href="#work">View project <ArrowDown size={17} /></a><a className="resume-link" href={resume} download>Download resume <Download size={16} /></a></div><div className="hero-social"><a href="https://github.com/iamsaravanandeveloper" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a><a href="https://leetcode.com/u/Saravanan_ES/" target="_blank" rel="noreferrer"><Code2 size={17} /> LeetCode <ArrowUpRight size={13} /></a></div></Reveal>
        <Reveal className="hero-portrait"><div className="portrait-stamp" aria-hidden="true">JAVA<br /><span>& a little curiosity.</span></div><div className="portrait-frame"><img src="/images/profile-hero.webp" alt="Saravanan E S" width="720" height="986" fetchPriority="high" /><div className="portrait-caption"><span className="status-dot" /><span>Currently building at <strong>BCT Consulting</strong></span><ArrowUpRight size={16} /></div></div><span className="portrait-note">The person behind the code.</span></Reveal>
      </section>
      <div className="stack-strip"><div className="container"><span>MY EVERYDAY STACK</span><strong>Java</strong><i>+</i><strong>Spring Boot</strong><i>+</i><strong>PostgreSQL</strong><i>+</i><strong>React.js</strong><a href="#skills">The full toolkit <ArrowUpRight size={15} /></a></div></div>
      <section className="container section project-section" id="work" aria-labelledby="project-title">
        <Reveal>
          <div className="project-section-heading"><span className="eyebrow">01 / PROJECT</span><span>Professional work at <strong>BCT Consulting</strong></span></div>
          <article className="unified-project">
            <div className="project-introduction">
              <h2 id="project-title">Enterprise workflow &amp; <br />revenue management</h2>
              <p>An enterprise platform that connects water distribution with revenue billing, financial accounting, and performance-based contractor payments. My work spans the business rules, Spring Boot services, and PostgreSQL calculations behind those processes.</p>
              <div className="project-role"><span>MY ROLE</span><strong>Software Developer · Backend &amp; database development</strong></div>
              <div className="project-technologies" aria-label="Project technologies">{['Java', 'Spring Boot', 'Spring JDBC', 'PostgreSQL', 'PL/pgSQL', 'React.js'].map(tool => <span key={tool}>{tool}</span>)}</div>
            </div>
            <div className="project-outcomes" aria-label="Project outcomes">
              <div><strong>7<span>+</span></strong><span>enterprise modules delivered</span></div>
              <div><strong>82<span>%</span></strong><span>faster API responses</span></div>
              <div><strong>&lt;700<span>ms</span></strong><span>query time, down from ~4.5 sec</span></div>
            </div>
            <div className="project-contributions">
              <h3>What I worked on</h3>
              <div className="contribution-grid">
                <div><Calculator size={20} /><div><h4>Performance-based contractor billing</h4><p>Implemented monthly payable calculations accounting for supply shortfalls, water quality, transmission losses, penalties, GST, and electricity recoveries.</p></div></div>
                <div><Layers3 size={20} /><div><h4>Water supply &amp; revenue operations</h4><p>Developed beneficiary and meter workflows, consumption validations, effective-date tariff logic, and water bill generation, correction, and cancellation across DCB operations.</p></div></div>
                <div><GitBranch size={20} /><div><h4>Multi-stage billing &amp; approval logic</h4><p>Implemented submission, certification, approval, and cancellation rules across controller, service, and DAO layers, with server-side eligibility checks and transactional database updates.</p></div></div>
                <div><Database size={20} /><div><h4>Database engineering &amp; reconciliation</h4><p>Developed PL/pgSQL procedures, functions, and triggers for financial calculations. Used CTEs, window functions, and cross-schema joins to reconcile operational and accounting data.</p></div></div>
                <div><ShieldCheck size={20} /><div><h4>Migration &amp; data integrity</h4><p>Contributed to PostgreSQL schema and data migration across local, testing, and AWS environments, validating source-to-target data and resolving cross-schema dependencies.</p></div></div>
                <div><Wrench size={20} /><div><h4>Production debugging &amp; performance</h4><p>Resolved billing discrepancies, tariff mismatches, duplicate records, and KPI calculation issues. Reduced API and query latency through profiling, indexing, and query restructuring.</p></div></div>
              </div>
            </div>
            <details className="project-details">
              <summary><span className="details-summary-copy"><strong>Technical details &amp; performance</strong><small>Architecture and before-and-after results</small></span><span className="details-action"><span className="details-open-label">Explore details</span><span className="details-close-label">Hide details</span><span className="details-indicator" aria-hidden="true" /></span></summary>
              <div className="project-details-content">
                <div className="project-architecture"><h4>Request lifecycle</h4><p>React.js <ArrowUpRight size={14} /> Spring Controller <ArrowUpRight size={14} /> Service <ArrowUpRight size={14} /> Repository / DAO <ArrowUpRight size={14} /> Spring JDBC <ArrowUpRight size={14} /> PostgreSQL</p><span>Business rules are implemented across service logic and database procedures, functions, and triggers. Application APIs were load-tested with Apache JMeter at up to 500 concurrent requests.</span></div>
                <div className="performance-detail"><div><span className="eyebrow">BEFORE &amp; AFTER</span><p>{metric === 'API' ? 'API response time' : 'Database query time'}</p></div><div className="metric-switch" aria-label="Choose performance comparison">{['API', 'Database'].map(item => <button key={item} aria-pressed={metric === item} onClick={() => setMetric(item)}>{item}</button>)}</div><div className="performance-bars" aria-live="polite"><div><span>Before</span><div className="performance-bar before" /><strong>{metric === 'API' ? '~1,000' : '~4,500'} ms</strong></div><div><span>After</span><div className="performance-bar after" style={{ width: metric === 'API' ? '11.7%' : '10%' }} /><strong>{metric === 'API' ? '180' : '<700'} ms</strong></div></div></div>
              </div>
            </details>
            <div className="project-footer"><a href={resume} target="_blank" rel="noreferrer">View resume <Download size={15} /></a></div>
          </article>
        </Reveal>
      </section>
      <section className="container section" id="experience"><Reveal className="experience-layout"><div><span className="eyebrow">02 / EXPERIENCE</span><h2>Where I’m<br />building.</h2><a className="text-link" href={resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={17} /></a></div><div className="job"><div className="job-heading"><span className="company-logo">BCT Consulting</span><span className="job-date">JUL 2025 — PRESENT</span></div><h3>Software Developer</h3><div className="job-location">BCT Consulting · Full-time · Chennai</div><p>Developing an enterprise application for revenue operations, financial accounting, and contractor billing. My focus is backend business logic, database engineering, and production reliability.</p><ul><li>Implementing performance-based monthly billing, tariff calculations, financial recoveries, and multi-stage approval rules.</li><li>Developing Spring Boot services and PostgreSQL procedures that connect operational water supply data with financial calculations.</li><li>Resolving reconciliation and production issues across DCB, FAS, PMS, and monthly billing, alongside database migration and query optimization.</li></ul></div></Reveal></section>
      <section className="toolkit-section" id="skills"><div className="container"><Reveal><div className="section-heading"><div><span className="eyebrow">03 / TOOLKIT</span><h2>The tools I work with.</h2></div><p>Most days, it starts with Java and SQL.</p></div><div className="skill-rows">{skillRows.map(([number, title, ...items]) => <div className="skill-row" key={number}><span className="skill-number">{number}</span><h3>{title}</h3><div>{items.map(item => <span key={item}>{item}</span>)}</div><ArrowUpRight size={19} /></div>)}</div></Reveal></div></section>
      <section className="container section" id="about"><Reveal className="about-layout"><div><span className="eyebrow">04 / A BIT ABOUT ME</span><h2>Commerce to code.<br />Still curious.</h2><div className="about-location"><MapPin size={16} /> Based in Chennai, Tamil Nadu</div></div><div className="about-copy"><p>I’m Saravanan. My degree is in commerce; my day job is building software. That mix helps when the feature I’m working on involves billing, payments, or figuring out how a business actually runs.</p><p>I like following a problem through the whole stack. Sometimes the fix is in a React form. Sometimes it’s a database join that’s doing far more work than it needs to.</p><div className="education"><span className="eyebrow">EDUCATION</span><strong>B.Com, Corporate Secretaryship</strong><span>Sri Krishna Adithya College of Arts and Science</span><span>2020 – 2023</span></div></div></Reveal></section>
      <section className="contact-section" id="contact"><div className="container"><Reveal><span className="eyebrow">HAVE SOMETHING IN MIND?</span><h2>Let’s talk<span aria-hidden="true">↗</span></h2><p>A developer role, a project, or a good technical problem.<br />You can reach me here.</p><a className="contact-email" href={`mailto:${email}`}>{email}<ArrowUpRight size={24} /></a><div className="contact-bottom"><a href="tel:+916385697778">+91 63856 97778</a><a href={resume} download>Download resume <Download size={15} /></a></div></Reveal></div></section>
    </main><footer className="container footer"><a className="wordmark" href="#home" aria-label="Saravanan home">se</a><p>© {new Date().getFullYear()} Saravanan E S</p><a href="#home">Back to top ↑</a></footer>
  </>;
}

export default function Portfolio() { return <LazyMotion features={domAnimation}><PortfolioPage /></LazyMotion>; }
