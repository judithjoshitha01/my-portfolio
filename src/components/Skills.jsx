
import { motion } from "framer-motion";
import {
  Code2,
  Laptop,
  Layers,
  Terminal,
  Database,
} from "lucide-react";

const skillGroups = [
  {
    icon: Code2,
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive and interactive websites using modern frontend technologies.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    icon: Terminal,
    number: "02",
    title: "Programming",
    description:
      "Developing programming fundamentals and improving logical thinking through practice.",
    skills: ["Python", "Problem Solving", "Functions"],
  },
  {
    icon: Laptop,
    number: "03",
    title: "Styling & Layout",
    description:
      "Creating responsive layouts and styling web applications with modern CSS tools.",
    skills: ["Tailwind CSS", "CSS Flexbox", "CSS Grid", "Responsive Design"],
  },
  {
    icon: Layers,
    number: "04",
    title: "Development Tools",
    description:
      "Using development tools to write, manage and build web applications.",
    skills: ["VS Code", "Git", "GitHub", "Vite", "npm"],
  },
  {
    icon: Database,
    number: "05",
    title: "Exploring Backend",
    description:
      "Building knowledge of backend development and learning how applications work behind the scenes.",
    skills: ["FastAPI – Exploring", "MySQL – Exploring"],
    wide: true,
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-[#FAF5EE] px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:px-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 lg:flex-row lg:items-end lg:gap-10">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#BD8584] sm:text-sm sm:tracking-[0.3em]">
              What I work with
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#59483E] sm:text-5xl md:text-6xl lg:text-7xl">
              Skills &{" "}
              <span className="italic text-[#BD8584]">
                technologies.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#927F72] sm:text-base">
            A growing collection of technologies, programming
            concepts and tools that I'm learning and exploring
            throughout my development journey.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className={`group relative overflow-hidden rounded-2xl border border-[#E9D8BB] bg-[#FFFAF0] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#59483E]/5 sm:p-7 md:p-8 lg:p-10 ${
                  group.wide ? "sm:col-span-2" : ""
                }`}
              >
                {/* Card Header */}
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3DCE0] text-[#BD8584] transition-colors duration-300 group-hover:bg-[#E9D8BB]/60 sm:h-12 sm:w-12">
                    <Icon size={23} />
                  </div>

                  <span className="font-serif text-2xl text-[#E9D8BB] sm:text-3xl">
                    {group.number}
                  </span>
                </div>

                {/* Card Content */}
                <h3 className="mt-6 font-serif text-xl text-[#59483E] sm:mt-7 sm:text-2xl">
                  {group.title}
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-7 text-[#927F72]">
                  {group.description}
                </p>

                {/* Skill Tags */}
                <div className="mt-6 flex flex-wrap gap-2 sm:mt-7">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E9D8BB] px-3 py-2 text-[11px] font-medium text-[#59483E] transition-all duration-300 hover:border-[#BD8584] hover:bg-[#F3DCE0] sm:px-4 sm:text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Learning Note */}
        <div className="mt-10 flex flex-col gap-4 border-t border-[#E9D8BB] pt-7 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pt-8">
          <p className="text-sm leading-6 text-[#927F72]">
            <span className="font-semibold text-[#59483E]">
              Always learning.
            </span>{" "}
            Continuously improving through practice and projects.
          </p>

          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#BD8584] sm:text-xs sm:tracking-[0.2em]">
            Learning · Building · Growing
          </span>
        </div>

      </div>
    </section>
  );
}

export default Skills;
