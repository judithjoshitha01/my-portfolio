
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Contact,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Codexa",
    category: "Web Application",
    description:
      "A developer-focused web project built to bring together useful tools and features in a dedicated digital workspace.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    live: "https://codexa-steel-eight.vercel.app/",
    github: "https://github.com/judithjoshitha01/codexa",
    icon: Code2,
    featured: true,
  },
  {
    number: "02",
    title: "Contact Management",
    category: "Management Application",
    description:
      "A contact management application designed to organize and manage contact information through a simple web interface.",
    technologies: ["React", "JavaScript", "CSS"],
    live: "https://contact-management-rose-pi.vercel.app/",
    github: "https://github.com/judithjoshitha01/contact-management",
    icon: Contact,
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-[#FFFAF0] px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:px-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#BD8584] sm:text-sm sm:tracking-[0.3em]">
              Selected work
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#59483E] sm:text-5xl md:text-6xl lg:text-7xl">
              Projects &
              <br />
              <span className="italic text-[#BD8584]">
                experiments.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#927F72] sm:text-base">
            A selection of projects where I explore technologies,
            practice my development skills and turn ideas into
            working applications.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="group overflow-hidden rounded-2xl border border-[#E9D8BB] bg-[#FAF5EE] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#59483E]/5"
              >
                {/* Project Visual */}
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#E9D8BB]/40 sm:h-64">
                  <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-[#BD8584]/30 sm:h-60 sm:w-60" />

                  <div className="absolute -bottom-20 -left-12 h-48 w-48 rounded-full border border-[#BD8584]/30 sm:h-60 sm:w-60" />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-white/80 bg-[#FFFAF0] shadow-xl shadow-[#59483E]/10 transition-transform duration-500 group-hover:scale-110 sm:h-28 sm:w-28">
                    <Icon
                      size={43}
                      strokeWidth={1.3}
                      className="text-[#BD8584] sm:h-12 sm:w-12"
                    />
                  </div>

                  <span className="absolute left-5 top-5 text-xs font-semibold tracking-[0.2em] text-[#927F72] sm:left-7 sm:top-7">
                    PROJECT / {project.number}
                  </span>

                  <span className="absolute bottom-5 right-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927F72] sm:bottom-7 sm:right-7">
                    {project.category}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-2xl text-[#59483E] sm:text-3xl">
                      {project.title}
                    </h3>

                    <span className="text-xs text-[#BD8584]">
                      Selected Project
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-[#927F72] sm:text-base">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#E9D8BB] px-3 py-2 text-[11px] font-medium text-[#59483E] sm:text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E9D8BB] pt-6">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#59483E] transition-colors hover:text-[#BD8584]"
                    >
                      Live Demo
                      <ArrowUpRight size={17} />
                    </a>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#927F72] transition-colors hover:text-[#BD8584]"
                    >
                      Source Code
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#E9D8BB] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#927F72]">
            <span className="font-semibold text-[#59483E]">
              More in progress.
            </span>{" "}
            Always exploring, learning and building.
          </p>

          <a
            href="https://github.com/judithjoshitha01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#BD8584] transition-colors hover:text-[#59483E]"
          >
            Explore GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;
