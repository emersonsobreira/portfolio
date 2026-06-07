import { useEffect, useState } from 'react'

const roles = [
  'Full Stack Developer',
  'Java & Spring Boot',
  'Salesforce Developer',
  'React & Angular',
]

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
      } else {
        setRoleIndex((i) => (i + 1) % roles.length)
        setTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section
      id="sobre"
      className="relative text-white min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-violet-700/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo-600/20 blur-[120px]" />
      </div>

      <div className="max-w-4xl px-6 animate-fade-in">
        <div className="inline-flex items-center gap-2 bg-violet-900/30 border border-violet-700/40 text-violet-300 text-sm px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
          Disponível para oportunidades
        </div>

        <p className="text-zinc-400 text-lg mb-2">Olá, eu sou</p>

        <h1 className="text-6xl md:text-7xl font-extrabold mb-4 leading-tight bg-gradient-to-r from-white via-violet-200 to-violet-400 bg-clip-text text-transparent">
          Emerson Sobreira 
        </h1>

        <div className="h-10 mb-6 flex items-center">
          <span className="text-2xl md:text-3xl font-semibold text-violet-400">
            {displayed}
            <span className="animate-blink ml-0.5 border-r-2 border-violet-400">&nbsp;</span>
          </span>
        </div>

        <p className="text-zinc-400 text-lg mb-10 max-w-2xl leading-relaxed">
          Desenvolvedor Full Stack apaixonado por construir soluções escaláveis com
          <span className="text-white font-medium"> Java</span>,
          <span className="text-white font-medium"> Spring Boot</span>,
          <span className="text-white font-medium"> React</span> e explorando o ecossistema
          <span className="text-violet-400 font-medium"> Salesforce</span>.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projetos"
            className="bg-violet-600 hover:bg-violet-500 px-8 py-3 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-violet-500/30 hover:-translate-y-0.5"
          >
            Ver Projetos
          </a>
          <a
            href="#contato"
            className="border border-zinc-600 hover:border-violet-500 hover:text-violet-300 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-0.5"
          >
            Contato
          </a>
        </div>

        <div className="mt-16 flex flex-wrap gap-8 text-center">
          {[['3+', 'Anos estudando'], ['10+', 'Tecnologias'], ['3+', 'Projetos']].map(([num, label]) => (
            <div key={label}>
              <p className="text-3xl font-bold text-violet-400">{num}</p>
              <p className="text-zinc-500 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
