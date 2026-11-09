import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, ShieldCheck, Send } from 'lucide-react'
import type { SimpleIcon } from 'simple-icons'
import { ContactModal } from './components/ContactModal'
import { architectureTopics, education, experiences, profile, projects, technologyGroups } from './data/portfolio'

function TechLogo({ icon }: { icon: SimpleIcon | string }) {
  if (typeof icon === 'string') return <img className="technology-logo" src={icon} alt="" aria-hidden="true" loading="lazy" />
  return <svg className="technology-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d={icon.path} /></svg>
}

function Tags({ items }: { items: string[] }) {
  return <div className="tag-list">{items.map(item => <span key={item}>{item}</span>)}</div>
}

function SectionLabel({ children }: { children: string }) {
  return <div className="section-label"><span>{children}</span><i /></div>
}

function SocialLinks({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return <div className={className}>
    <a href={`mailto:${profile.email}`} aria-label={`Enviar correo a ${profile.name}`}><Mail size={16} aria-hidden="true" /><span>{compact ? 'Correo' : profile.email}</span></a>
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Yusleidy Gamboa"><Linkedin size={16} aria-hidden="true" /><span>LinkedIn</span></a>
    <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub de Yusleidy Gamboa"><Github size={16} aria-hidden="true" /><span>GitHub</span></a>
  </div>
}

function ProjectVisual({ project }: { project: (typeof projects)[number] }) {
  if (project.screenshot) {
    return <div className={`project-visual project-screenshot-placeholder ${project.tone}`}>
      <img className="project-screenshot" src={project.screenshot} alt={`Captura de pantalla de ${project.name}`} loading="lazy" />
    </div>
  }

return <div className={`project-visual project-screenshot-placeholder ${project.tone}`}>
    <div className="screenshot-window"><div className="screenshot-chrome"><i /><i /><i /><span>{project.name}</span></div><div className="screenshot-body"><div className="screenshot-sidebar"><b>{project.name.split(' ').map(word => word[0]).join('')}</b><i /><i /><i /></div><div className="screenshot-content"><span className="screenshot-kicker">VISTA PREVIA PENDIENTE</span><strong>Captura real del proyecto</strong><span className="screenshot-line" /><span className="screenshot-line short" /><div className="screenshot-blocks"><i /><i /><i /></div></div></div></div>
    <span className="screenshot-note">PLACEHOLDER · SIN CAPTURA REAL</span>
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [photoFailed, setPhotoFailed] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const [backendFocus, fullStackFocus] = profile.specialty.split(' | ')

  return <>
    <header className="topbar">
      <a className="wordmark" href="#inicio" aria-label="Inicio">y<span>.</span>dev</a>
      <button className="menu-toggle" aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav id="main-navigation" className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegación principal">
        {[['Sobre mí', '#sobre-mi'], ['Experiencia', '#experiencia'], ['Proyectos', '#proyectos'], ['Contacto', '#contacto']].map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
        <button className="nav-cta" type="button" onClick={() => { closeMenu(); setContactOpen(true) }}>Hablemos <ArrowUpRight size={15} /></button>
      </nav>
    </header>
    <main>
      <section className="hero wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> {profile.role.toUpperCase()}</div>
          <h1>Hola, soy<br /><span>{profile.name}.</span></h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-specialty">{backendFocus} <span>|</span> {fullStackFocus}</p>
          <p className="hero-intro">Desarrolladora de software con experiencia en construcción y mantenimiento de sistemas empresariales, desarrollo de APIs REST e integración de servicios. Me enfoco en crear soluciones mantenibles, comprender los problemas y convertir necesidades reales en software funcional.</p>
          <div className="hero-actions">
            <button className="button button-dark opportunity-button" type="button" onClick={() => setContactOpen(true)}>Hablemos de una oportunidad <ArrowUpRight size={16} /></button>
            <a className="button button-light" href="#proyectos">Ver proyectos <ArrowRight size={16} /></a>
            <a className="button button-cv" href={profile.cv} download>Descargar mi CV <ArrowDown size={16} /></a>
          </div>
          <SocialLinks className="hero-profile-links" compact />
          <div className="hero-tech"><span className="hero-tech-label">TECNOLOGÍAS PRINCIPALES</span><div className="hero-tech-list">{['Java', 'Spring Boot', 'Laravel', 'React', 'MySQL'].map(tech => <span key={tech}>{tech}</span>)}</div></div>
        </div>
        <div className="hero-photo-wrap"><div className="hero-photo-frame">
          {!photoFailed && <img className="hero-photo" src={profile.photo} alt={`Retrato profesional de ${profile.name}`} fetchPriority="high" onError={() => setPhotoFailed(true)} />}
          {photoFailed && <div className="photo-placeholder"><span className="photo-monogram">YG</span><span className="photo-placeholder-title">Tu fotografía profesional</span><span className="photo-placeholder-path">public{profile.photo}</span></div>}
        </div><div className="photo-caption"><span className="status-dot" /> DESARROLLADORA DE SOFTWARE <span className="photo-caption-line" /></div><span className="photo-index">01 / PERFIL</span></div>
        <a className="scroll-hint" href="#sobre-mi"><span>SCROLL PARA EXPLORAR</span><ArrowDown size={14} /></a>
      </section>

      <section className="intro-section" id="sobre-mi"><div className="wrap intro-grid">
        <SectionLabel>01 / PERFIL</SectionLabel>
        <div className="intro-content"><h2>Entender el problema<br />es parte de <span>resolverlo.</span></h2><div className="intro-bottom"><p>He participado desde etapas iniciales en la construcción de software empresarial: levantamiento de requerimientos, comprensión de procesos, diseño de soluciones y desarrollo de funcionalidades. También he trabajado en pruebas, corrección de errores, atención a usuarios y evolución de sistemas.</p><p>Ese trabajo me permite considerar el ciclo completo del software: comprender una necesidad, encontrar la causa de un problema y cuidar que los cambios sigan siendo claros y mantenibles.</p></div><a className="text-link" href="#experiencia">Conoce mi recorrido <ArrowRight size={16} /></a></div>
      </div></section>

      <section className="tech-section wrap" id="tecnologias"><div className="section-heading"><div><SectionLabel>02 / HERRAMIENTAS</SectionLabel><h2>Un stack construido<br /><span>para resolver.</span></h2></div><p>Tecnologías y prácticas con las que he trabajado, organizadas según el área a la que aportan.</p></div>
        <div className="tech-category-grid">{technologyGroups.map((group, index) => <article className="tech-category" key={group.title}><div className="tech-category-heading"><h3>{group.title}</h3><span className="mono">{String(index + 1).padStart(2, '0')}</span></div><ul className="technology-list">{group.technologies.map(technology => <li className="technology-item" key={technology.name} style={{ color: technology.color }}><TechLogo icon={technology.icon} /><span>{technology.name}</span></li>)}</ul></article>)}</div>
      </section>

      <section className="experience-section" id="experiencia"><div className="wrap experience-grid"><div className="experience-aside"><SectionLabel>03 / TRAYECTORIA</SectionLabel><h2>Experiencia<br />en sistemas<br /><span>reales.</span></h2><p>Participación desde las etapas iniciales: comprender necesidades del negocio, diseñar y desarrollar soluciones, y evolucionarlas con el uso.</p><a className="text-link" href="#contacto">Hablemos de mi experiencia <ArrowRight size={16} /></a></div><div className="experience-list">{experiences.map((experience, index) => <article className="experience-item experience-item-refined" key={experience.organization}><div className="experience-date">{String(index + 1).padStart(2, '0')}<br /><span>{experience.period || 'EXPERIENCIA'}</span></div><div><h3>{experience.organization}</h3><p className="experience-org">{experience.context}</p><ul className="responsibility-list">{experience.responsibilities.map(item => <li key={item}>{item}</li>)}</ul><Tags items={experience.technologies} /></div></article>)}</div></div></section>

      <section className="projects-section wrap" id="proyectos"><div className="section-heading projects-heading"><div><SectionLabel>04 / TRABAJO SELECCIONADO</SectionLabel><h2>Proyectos con<br /><span>contexto real.</span></h2></div><p>Casos de estudio que muestran el problema, mi contribución y el enfoque técnico. Las imágenes corresponden a los proyectos disponibles.</p></div><div className="projects-grid projects-grid-refined">{projects.map(project => <article className={`project-card project-card-refined `} key={project.number}><ProjectVisual project={project} /><div className="project-content"><div className="project-title-row"><span className="project-number">{project.number}</span><div><span className="project-category">{project.category}</span><h3>{project.name}</h3></div></div><div className="project-detail"><span>PROBLEMA</span><p>{project.problem}</p></div><div className="project-detail"><span>MI CONTRIBUCIÓN</span><p>{project.contribution}</p></div><div className="project-detail"><span>ENFOQUE TÉCNICO</span><p>{project.technicalFocus}</p></div><Tags items={project.technologies} /><div className="project-links">{project.repository && <a href={project.repository} target="_blank" rel="noreferrer"><Github size={14} />Repositorio <ArrowUpRight size={13} /></a>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Ver demo <ArrowUpRight size={13} /></a>}{!project.repository && !project.demo && <span>Enlaces no disponibles públicamente</span>}</div></div></article>)}</div></section>

      <section className="architecture-section"><div className="wrap architecture-grid"><div className="architecture-aside"><SectionLabel>05 / CONOCIMIENTOS TÉCNICOS</SectionLabel><h2>Diseñar con<br /><span>buenas bases.</span></h2><p>Conceptos que orientan mi forma de estructurar y mantener software. La experiencia concreta de cada proyecto se describe en sus respectivos casos de estudio.</p><div className="architecture-stamp"><ShieldCheck size={20} /><span>CRITERIO<br />TÉCNICO</span></div><div className="architecture-flow" aria-label="Flujo conceptual de una API: cliente, API REST, lógica de negocio y datos"><span>Cliente</span><ArrowRight size={14} /><span>API REST</span><ArrowRight size={14} /><span>Dominio</span><ArrowRight size={14} /><span>Datos</span></div></div><div className="principles">{architectureTopics.map((topic, index) => <article className="principle" key={topic.title}><span className="principle-num">{String(index + 1).padStart(2, '0')}</span><div><h3>{topic.title}</h3><p>{topic.text}</p></div><ArrowUpRight size={17} /></article>)}</div></div></section>

      <section className="education-section wrap" id="formacion"><div className="education-head"><SectionLabel>06 / FORMACIÓN</SectionLabel><h2>Formación para<br /><span>seguir construyendo.</span></h2></div><div className="education-cards">{education.map(item => <article className="education-card" key={item.institution}><div className={`edu-icon ${item.status === 'En curso' ? 'edu-icon-outline' : ''}`}>{item.mark}</div><div><span className="edu-kicker">{item.institution}</span><h3>{item.program}</h3></div><span className={`edu-status ${item.status === 'En curso' ? 'edu-status-active' : ''}`}>{item.status.toUpperCase()}</span></article>)}</div></section>

      <section className="contact-section" id="contacto"><div className="wrap contact-wrap"><SectionLabel>07 / CONTACTO</SectionLabel><div className="contact-main"><div><span className="contact-kicker">CONVERSEMOS</span><h2>Conectemos para<br /><span>crear soluciones.</span></h2></div><button className="contact-round" type="button" onClick={() => setContactOpen(true)} aria-label="Abrir formulario de contacto"><Mail size={27} /></button></div><div className="contact-bottom"><p>Perfil orientado a oportunidades Backend y Full Stack, desarrollo de sistemas empresariales e integración de servicios.</p><div className="contact-links"><SocialLinks className="contact-profile-links" /> <a href={profile.cv} download><ArrowDown size={16} />Descargar mi CV<ArrowUpRight size={14} /></a></div></div></div></section>
    </main>
    <footer className="footer wrap"><a className="wordmark" href="#inicio">y<span>.</span>dev</a><span className="footer-tagline">Diseñado y construido con intención.</span><SocialLinks className="footer-profile-links" compact /><a href="#inicio" className="back-top">VOLVER ARRIBA ↑</a><span className="copyright">© {new Date().getFullYear()} {profile.name}</span></footer>
    <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
  </>
}

export default App

