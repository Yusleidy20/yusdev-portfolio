import { contactEmail } from './contact-config'

export const profile = {
  name: 'Yusleidy Gamboa',
  role: 'Software Developer',
  specialty: 'Backend-focused | Full Stack Developer',
  email: contactEmail,
  linkedin: 'https://www.linkedin.com/in/yusleidy-gamboa-914299196/',
  github: 'https://github.com/Yusleidy20',
  cv: '/cv.pdf',
  photo: '/images/yusleidy-gamboa.jpg',
}

import { siSpring, siSpringboot, siPhp, siLaravel, siPython, siJavascript, siTypescript, siReact, siAngular, siHtml5, siCss, siVite, siMysql, siPostgresql, siDocker, siGit, siGithub, siLinux, siNginx, siPostman, siSwagger } from 'simple-icons'

export const technologyGroups = [
  { title: 'Backend', technologies: [
    { name: 'Java', icon: '/icons/java.svg', color: '#E76F00' },
    { name: 'Spring Boot', icon: siSpringboot, color: `#${siSpringboot.hex}` },
    { name: 'Spring WebFlux', icon: siSpring, color: `#${siSpring.hex}` },
    { name: 'PHP', icon: siPhp, color: `#${siPhp.hex}` },
    { name: 'Laravel', icon: siLaravel, color: `#${siLaravel.hex}` },
    { name: 'Python', icon: siPython, color: `#${siPython.hex}` },
  ] },
  { title: 'Frontend', technologies: [
    { name: 'JavaScript', icon: siJavascript, color: `#${siJavascript.hex}` },
    { name: 'TypeScript', icon: siTypescript, color: `#${siTypescript.hex}` },
    { name: 'React', icon: siReact, color: `#${siReact.hex}` },
    { name: 'Angular', icon: siAngular, color: `#${siAngular.hex}` },
    { name: 'HTML5', icon: siHtml5, color: `#${siHtml5.hex}` },
    { name: 'CSS3', icon: siCss, color: `#${siCss.hex}` },
    { name: 'Vite', icon: siVite, color: `#${siVite.hex}` },
  ] },
  { title: 'Bases de datos', technologies: [
    { name: 'MySQL', icon: siMysql, color: `#${siMysql.hex}` },
    { name: 'PostgreSQL', icon: siPostgresql, color: `#${siPostgresql.hex}` },
  ] },
  { title: 'Infraestructura y herramientas', technologies: [
    { name: 'AWS', icon: '/icons/aws.svg', color: '#FF9900' },
    { name: 'Docker', icon: siDocker, color: `#${siDocker.hex}` },
    { name: 'Git', icon: siGit, color: `#${siGit.hex}` },
    { name: 'GitHub', icon: siGithub, color: `#${siGithub.hex}` },
    { name: 'Linux', icon: siLinux, color: `#${siLinux.hex}` },
    { name: 'Nginx', icon: siNginx, color: `#${siNginx.hex}` },
    { name: 'Postman', icon: siPostman, color: `#${siPostman.hex}` },
    { name: 'Swagger / OpenAPI', icon: siSwagger, color: `#${siSwagger.hex}` },
  ] },
]

export const experiences = [
  {
    organization: 'Mundo Industrial',
    context: 'Desarrollo y mantenimiento de ERP empresarial.',
    period: '',
    responsibilities: [
      'Participé desde las etapas iniciales: levantamiento y análisis de requerimientos, comprensión del negocio, diseño de soluciones, desarrollo de funcionalidades y evolución del ERP.',
      'Requerimientos → análisis de procesos → diseño de soluciones → desarrollo y pruebas → mantenimiento y evolución.',
      'Desarrollo de módulos con Laravel, PHP y MySQL; pruebas, corrección de errores y optimización de funcionalidades y consultas.',
    ],
    technologies: ['Laravel', 'PHP', 'MySQL'],
  },
  {
    organization: 'PRAGMA',
    context: 'Proyecto CRECI',
    period: '',
    responsibilities: [
      'Participación en desarrollo de software.',
      'Soporte técnico y atención a usuarios.',
      'Identificación, diagnóstico y resolución de incidencias.',
      'Corrección de errores y seguimiento de problemas reportados.',
    ],
    technologies: ['Desarrollo de software', 'Soporte técnico'],
  },
]

export const projects = [
  {
    number: '01', name: 'SkillUp Workspace', category: 'Plataforma Full Stack', tone: 'lavender',
    problem: 'La plataforma necesita conectar una aplicación React con servicios backend mediante interfaces API y autenticación.',
    contribution: 'Desarrollo Backend, APIs REST, autenticación JWT, integración frontend/backend, documentación y pruebas de endpoints.',
    technicalFocus: 'Separación entre backend Spring Boot y frontend React con TypeScript, conectados mediante APIs REST.',
    technologies: ['Java', 'Spring Boot', 'React', 'TypeScript', 'JWT'], screenshot: '/images/skillup-workspace.png', repository: '', demo: 'https://skillup-workspace.netlify.app/',
  },
  {
    number: '03', name: 'Lexoria Legal Partners', category: 'Sitio web corporativo', tone: 'blue',
    problem: 'Presentar los servicios y el equipo de una firma legal con una imagen profesional y una navegación clara.',
    contribution: 'Desarrollo de una experiencia web corporativa para comunicar las áreas de práctica y facilitar el contacto con clientes.',
    technicalFocus: 'Sitio web informativo con diseño adaptable y llamados a la acción para agendar consultas.',
    technologies: ['Diseño web', 'Desarrollo frontend', 'Responsive'], screenshot: 'https://image.thum.io/get/width/1200/crop/800/https://lexoria-legal-partners.netlify.app/', repository: '', demo: 'https://lexoria-legal-partners.netlify.app/',
  },
  {
    number: '02', name: 'NautiFlow', category: 'Gestión de transporte marítimo', tone: 'blue',
    problem: 'Centralizar la gestión de lancheros, embarcaciones, documentos, zonas, viajes y solicitudes de transporte.',
    contribution: 'Desarrollo backend, endpoints administrativos y públicos, autenticación y autorización JWT, validación documental.',
    technicalFocus: 'Servicios con Spring Boot y control de acceso mediante autenticación y autorización JWT.',
    technologies: ['Java', 'Spring Boot', 'JWT'], screenshot: '/images/nautiflow.png', repository: '', demo: 'https://nautiflow.netlify.app/',
  },
]

export const architectureTopics = [
  { title: 'Arquitectura hexagonal', text: 'Separación entre dominio, casos de uso y dependencias externas para facilitar el mantenimiento.' },
  { title: 'Domain-Driven Design', text: 'Modelado del software a partir del lenguaje y las reglas del dominio.' },
  { title: 'Principios SOLID', text: 'Responsabilidades enfocadas y límites claros entre componentes.' },
  { title: 'APIs REST y seguridad', text: 'Diseño de endpoints, validación de solicitudes y autenticación y autorización JWT.' },
  { title: 'Microservicios', text: 'Conceptos de sistemas distribuidos y comunicación entre servicios.' },
]

export const education = [
  { institution: 'Servicio Nacional de Aprendizaje — SENA', program: 'Tecnología en Análisis y Desarrollo de Software', status: 'Completada', mark: 'S' },
  { institution: 'Universidad Nacional Abierta y a Distancia — UNAD', program: 'Ingeniería de Sistemas', status: 'En curso', mark: 'IS' },
]









