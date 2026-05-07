const techStack = [
  { category: 'Frontend', technologies: ['React.js', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Redux'] },
  { category: 'Backend', technologies: ['Node.js', 'Express', 'Socket.io', 'REST APIs', 'MongoDB'] },
  { category: 'Languages', technologies: ['JavaScript', 'TypeScript', 'C++', 'HTML5', 'CSS3'] },
  { category: 'Tools', technologies: ['Git', 'Docker', 'VS Code', 'npm', 'Vite'] },
]

export default function About() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get to know me</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-2 mb-6">About Me</h1>
          <p className="text-gray-light max-w-2xl mx-auto text-lg">
            Passionate full-stack developer with a strong foundation in modern web technologies
            and a track record of delivering high-quality solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">My Journey</h2>
            <p className="text-gray-light leading-relaxed">
              I am a dedicated full-stack developer specializing in building exceptional digital experiences.
              With expertise spanning React.js, TypeScript, Node.js, and C++, I bring a comprehensive
              skill set to every project.
            </p>
            <p className="text-gray-light leading-relaxed">
              My approach combines clean architecture with modern design principles, ensuring that
              applications are not only visually appealing but also performant and maintainable.
              I believe in writing code that tells a story.
            </p>
            <p className="text-gray-light leading-relaxed">
              Whether it's crafting responsive interfaces with Tailwind CSS, building real-time
              applications with Socket.io, or optimizing backend performance with Node.js,
              I deliver solutions that exceed expectations.
            </p>
          </div>

          <div className="bg-dark-light rounded-2xl p-8 border border-white/5">
            <h2 className="text-2xl font-bold text-white mb-6">Quick Facts</h2>
            <div className="space-y-4">
              {[
                { label: 'Name', value: 'Full Stack Developer' },
                { label: 'Email', value: 'developer@portfolio.com' },
                { label: 'Location', value: 'Available Worldwide' },
                { label: 'Availability', value: 'Open to opportunities' },
              ].map((fact) => (
                <div key={fact.label} className="flex justify-between items-center py-3 border-b border-white/5">
                  <span className="text-gray-light">{fact.label}</span>
                  <span className="text-white font-medium">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Tech Stack</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStack.map((group) => (
              <div key={group.category} className="bg-dark rounded-2xl p-6 border border-white/5 hover:border-primary/30 transition-colors">
                <h3 className="text-white font-semibold mb-4">{group.category}</h3>
                <div className="space-y-2">
                  {group.technologies.map((tech) => (
                    <div key={tech} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span className="text-gray-light text-sm">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 lg:p-12 border border-primary/20">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">Let's Work Together</h2>
            <p className="text-gray-light mb-8">
              I'm always interested in hearing about new projects and opportunities.
              Whether you have a question or just want to say hi, feel free to reach out.
            </p>
            <a
              href="/contact"
              className="inline-flex px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-primary/25"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
