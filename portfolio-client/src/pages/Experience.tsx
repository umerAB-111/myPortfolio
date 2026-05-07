const experiences = [
  {
    year: "2024 - Present",
    role: "junior Full Stack Developer",
    company: "Tech Innovations Inc.",
    description:
      "Leading development of enterprise web applications using React, TypeScript, and Node.js. Architecting scalable microservices and real-time communication systems.",
    technologies: ["React", "TypeScript", "Node.js", "Socket.io", "MongoDB"],
  },
  {
    year: "2022 - 2024",
    role: "Full Stack Developer",
    company: "Digital Solutions Ltd.",
    description:
      "Built and maintained multiple client-facing applications with modern tech stack. Implemented real-time features and optimized application performance.",
    technologies: [
      "React",
      "JavaScript",
      "Node.js",
      "Tailwind CSS",
      "PostgreSQL",
    ],
  },
  {
    year: "2021 - 2022",
    role: "Frontend Developer",
    company: "Creative Agency Co.",
    description:
      "Developed responsive web interfaces and interactive components. Collaborated with design teams to implement pixel-perfect UIs with modern CSS frameworks.",
    technologies: ["React", "Tailwind CSS", "TypeScript", "Figma"],
  },
  {
    year: "2020 - 2021",
    role: "Junior Developer",
    company: "StartUp Hub",
    description:
      "Started professional journey building web applications. Gained hands-on experience with full-stack development and agile methodologies.",
    technologies: ["JavaScript", "React", "Node.js", "C++"],
  },
];

const education = [
  {
    year: "2019 - 2025",
    institution: "Technical University",
    description:
      "Focused on software engineering, algorithms, and web development technologies.",
  },
];

export default function Experience() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            My background
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mt-2 mb-6">
            Experience
          </h1>
          <p className="text-gray-light max-w-2xl mx-auto text-lg">
            A proven track record of delivering high-quality software solutions
            across various industries and technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-8">
              Work Experience
            </h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="relative pl-8 pb-8 border-l border-white/10 last:border-l-0 last:pb-0"
                >
                  <div className="absolute left-0 top-0 w-3 h-3 -translate-x-1.5 bg-primary rounded-full ring-4 ring-dark" />
                  <div className="bg-dark-light rounded-xl p-6 border border-white/5 hover:border-primary/20 transition-colors">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-primary text-sm font-medium">
                        {exp.year}
                      </span>
                      <span className="text-gray-light text-sm">•</span>
                      <span className="text-gray-light text-sm">
                        {exp.company}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {exp.role}
                    </h3>
                    <p className="text-gray-light text-sm leading-relaxed mb-4">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-primary/10 text-primary-light text-xs rounded-full border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-8">Education</h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-dark-light rounded-xl p-6 border border-white/5"
                >
                  <span className="text-primary text-sm font-medium">
                    {edu.year}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-light text-sm mt-1">
                    {edu.institution}
                  </p>
                  <p className="text-gray-light text-sm mt-3 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6 border border-primary/20">
              <h3 className="text-white font-semibold mb-3">
                Key Achievements
              </h3>
              <ul className="space-y-3">
                {[
                  "Delivered 50+ successful projects",
                  "Reduced load times by 40%",
                  "Built real-time systems serving 10k+ users",
                  "Mentored 5+ junior developers",
                ].map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-2 text-sm text-gray-light"
                  >
                    <span className="text-primary mt-1">✦</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
