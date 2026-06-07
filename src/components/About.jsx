function About() {
  return (
    <section id="sobre-mim" className="text-white py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <p className="text-violet-400 text-sm font-medium mb-2 uppercase tracking-widest">Sobre</p>
          <h2 className="text-4xl font-bold mb-6">Quem sou eu</h2>
          <p className="text-zinc-400 leading-relaxed mb-4">
            Sou um desenvolvedor Full Stack apaixonado por tecnologia e resolução de problemas reais.
            Tenho experiência com backend robusto em <span className="text-white font-medium">Java e Spring Boot</span>,
            frontend moderno com <span className="text-white font-medium">React e Angular</span>, e
            bancos de dados relacionais como <span className="text-white font-medium">PostgreSQL</span>.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-6">
            Atualmente expandindo meu conhecimento no ecossistema
            <span className="text-sky-400 font-medium"> Salesforce</span>, explorando
            Apex, Lightning Web Components e automações com Flow Builder.
            Acredito que a melhor forma de crescer é construindo — cada projeto é uma oportunidade de aprender.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://linkedin.com/in/emersonsobreira"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-600/40 text-blue-400 px-4 py-2 rounded-lg text-sm transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
            <a
              href="https://github.com/emersonsobreira"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-zinc-700/40 hover:bg-zinc-700/60 border border-zinc-600/40 text-zinc-300 px-4 py-2 rounded-lg text-sm transition"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.39.6.11.82-.26.82-.58v-2.16c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02 0 2.04.13 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Backend', value: 'Java & Spring', icon: '⚙️' },
            { label: 'Frontend', value: 'React & Angular', icon: '🎨' },
            { label: 'Banco de Dados', value: 'PostgreSQL', icon: '🗄️' },
            { label: 'Aprendendo', value: 'Salesforce', icon: '☁️' },
          ].map(({ label, value, icon }) => (
            <div
              key={label}
              className="bg-zinc-800/60 border border-zinc-700/60 rounded-2xl p-5 hover:border-violet-500/40 transition"
            >
              <div className="text-2xl mb-2">{icon}</div>
              <p className="text-zinc-500 text-xs mb-1">{label}</p>
              <p className="font-semibold text-sm">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
