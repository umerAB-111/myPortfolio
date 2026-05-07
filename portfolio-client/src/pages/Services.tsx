const services = [
  {
    icon: '⚛️',
    title: 'React.js Development',
    description: 'Building dynamic, high-performance web applications with React.js, leveraging hooks, context, and modern patterns for scalable solutions.',
    features: ['Component Architecture', 'State Management', 'Performance Optimization', 'SSR/SSG'],
  },
  {
    icon: '📘',
    title: 'TypeScript Solutions',
    description: 'Developing type-safe applications with TypeScript, ensuring code quality, maintainability, and reducing runtime errors across your projects.',
    features: ['Type Safety', 'Code Quality', 'Refactoring', 'Migration Services'],
  },
  {
    icon: '🟢',
    title: 'Node.js Backend',
    description: 'Creating robust, scalable backend systems with Node.js and Express, including RESTful APIs, microservices, and database integration.',
    features: ['REST APIs', 'Database Design', 'Authentication', 'API Documentation'],
  },
  {
    icon: '🔌',
    title: 'Real-Time Applications',
    description: 'Implementing real-time features with Socket.io for live chat, notifications, collaborative tools, and data streaming applications.',
    features: ['Live Chat', 'Notifications', 'Data Streaming', 'Collaboration Tools'],
  },
  {
    icon: '🎨',
    title: 'UI/UX with Tailwind CSS',
    description: 'Crafting beautiful, responsive interfaces with Tailwind CSS, focusing on user experience, accessibility, and modern design principles.',
    features: ['Responsive Design', 'Design Systems', 'Animation', 'Accessibility'],
  },
  {
    icon: '⚡',
    title: 'C++ Development',
    description: 'Developing high-performance applications and system-level software with C++, optimizing for speed and memory efficiency.',
    features: ['System Programming', 'Performance Tuning', 'Algorithm Design', 'Optimization'],
  },
]

export default function Services() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">What I offer</span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-2 mb-6">Services</h1>
          <p className="text-gray-light max-w-2xl mx-auto text-lg">
            Comprehensive development services tailored to your needs,
            from frontend interfaces to backend infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 bg-dark-light rounded-2xl border border-white/5 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-light text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-light">
                    <span className="w-1 h-1 bg-primary rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 border border-primary/20 rounded-full">
            <span className="text-primary-light text-sm">Need a custom solution?</span>
            <a href="/contact" className="text-primary hover:text-primary-light text-sm font-medium transition-colors">
              Let's talk →
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
