// Fill in the empty values. Links appear automatically once set.
export const me = {
  email: '',      // e.g. 'you@example.com'
  linkedin: '',   // full https:// URL
  resume: '',     // put resume.pdf in /public and set '/resume.pdf'
  photo: '/profile.svg',
  github: 'https://github.com/srinidhi-01',
}
// "*" marks fundamentals still being developed
export const skills = [
  ['Languages', ['Java', 'JavaScript', 'Python']],
  ['Frontend', ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Web Design']],
  ['Backend', ['Java', 'Spring Boot*', 'REST APIs']],
  ['Databases', ['MySQL', 'PostgreSQL*', 'H2 Database']],
  ['CS fundamentals', ['Data Structures and Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks*']],
  ['Developer tools', ['Git', 'GitHub', 'Postman', 'VS Code', 'IntelliJ IDEA']],
  ['Also explored', ['Ollama', 'Mistral', 'AI-assisted development', 'API integration']],
]
export const projects = [
  { name: 'Asset Recovery Management Portal', art: '📦', url: 'https://github.com/srinidhi-01/asset-recovery',
    text: 'A web app for managing missing and recovered assets.', more: 'Users can report missing items, upload images, search for items and manage recovery information.',
    tech: ['React.js', 'Java', 'Spring Boot', 'REST APIs', 'H2 Database', 'Postman'] },
  { name: 'DT-Fellow-Analyzer', art: '🧠', url: 'https://github.com/srinidhi-01/DT-Fellow-Analyzer',
    text: 'AI-assisted analysis of supervisor and intern conversations.', more: 'Generates structured evaluations, performance scores, supporting evidence and follow-up questions.',
    tech: ['Java', 'Spring Boot', 'JavaScript', 'HTML', 'CSS', 'Ollama', 'Mistral'] },
  { name: 'Weather Application', art: '⛅', url: '',
    text: 'Fetches and displays weather information.', more: 'Uses the external OpenWeatherMap API through a Flask app.',
    tech: ['Python', 'Flask', 'OpenWeatherMap API'] },
]
export const jobs = [
  ['Web Developer Intern', 'InAmigos', 'May 2026 – July 2026', ['Worked on website redesign and frontend development.', 'Developed and improved multiple web pages using React, HTML and CSS.', 'Contributed to backend integration using Java and Spring Boot.', 'Improved user interface and website usability.']],
  ['Graphic Designer Intern', 'InAmigos', 'May 2025 – June 2025', ['Worked on creative graphic design tasks.', 'Contributed to visual content and design activities.']],
  ['Training', 'ULS Technologies and Path Creators', '', ['Java and OOP fundamentals at ULS Technologies.', 'HTML, CSS and DOM at Path Creators.']],
]
