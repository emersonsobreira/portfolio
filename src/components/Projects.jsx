const projects = [
  {
    title: 'SolicitaCtbj',
    description:
      'Sistema para solicitação de chaves de laboratório utilizando Next.js, Node.js, Prisma e PostgreSQL.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Node.js'],
    github: 'https://github.com/emersonsobreira',
    color: 'from-violet-500/10 to-indigo-500/10',
    accent: 'border-violet-500/50',
  },
  {
    title: 'Habit Manager',
    description:
      'Aplicação para gerenciamento de hábitos e rotinas com autenticação JWT e Spring Security.',
    tech: ['Java', 'Spring Boot', 'JWT', 'PostgreSQL'],
    github: 'https://github.com/emersonsobreira',
    color: 'from-green-500/10 to-emerald-500/10',
    accent: 'border-green-500/50',
  },
  {
    title: 'FURIA Challenge',
    description:
      'Projeto para coleta e validação de dados de fãs de esports com integração social e API REST.',
    tech: ['Java', 'API REST', 'PostgreSQL', 'Spring Boot'],
    github: 'https://github.com/emersonsobreira',
    color: 'from-sky-500/10 to-cyan-500/10',
    accent: 'border-sky-500/50',
  },
]

function Projects() {
  return (
    <section id="projetos" className="text-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-violet-400 text-sm font-medium mb-2 uppercase tracking-widest">Portfólio</p>
          <h2 className="text-4xl font-bold">Projetos</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className={`group relative bg-gradient-to-br ${project.color} bg-zinc-800/60 border border-zinc-700/60 hover:${project.accent} rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-700/60 flex items-center justify-center">
                  <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7h18M3 12h18M3 17h18" />
                  </svg>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-white transition"
                  aria-label="GitHub"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.16c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              </div>

              <h3 className="text-xl font-bold mb-2">{project.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed flex-1 mb-5">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs bg-zinc-700/60 text-zinc-300 px-3 py-1 rounded-full border border-zinc-600/40"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
