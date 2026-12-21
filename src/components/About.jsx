
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  Sparkles,
  Terminal,
} from "lucide-react";

const aboutCards = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Currently Pursuing B.E. in Computer Science and Engineering at PSN College of Engineering and Technology (2025–2029).",
  },
  {
    icon: Code2,
    title: "Current Focus",
    description:
      "Exploring frontend development and building responsive websites using HTML, CSS, JavaScript and React.",
  },
  {
    icon: Terminal,
    title: "Future Goal",
    description:
      "Working towards becoming a Python Developer by strengthening my programming fundamentals and exploring backend development.",
    wide: true,
  },
];

function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#FFFAF0] px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:px-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#BD8584] sm:text-sm sm:tracking-[0.3em]">
            Get to know me
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#59483E] sm:text-5xl md:text-6xl lg:text-7xl">
            A little bit
            <br />
            <span className="italic text-[#BD8584]">
              about me.
            </span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">

          {/* About Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <p className="text-lg leading-relaxed text-[#59483E] sm:text-xl">
              Hello! I'm{" "}
              <span className="font-semibold">
                Judith Joshitha D S A
              </span>
              , a second-year student passionate about programming
              and software development.
            </p>

            <p className="mt-5 text-sm leading-8 text-[#927F72] sm:mt-6 sm:text-base">
              I'm currently focused on frontend development,
              exploring technologies like HTML, CSS, JavaScript
              and React while building practical projects.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#927F72] sm:mt-5 sm:text-base">
              Beyond frontend, I'm interested in Python and
              backend development. My long-term goal is to
              become a Python Developer, and I'm continuously
              learning and improving my programming skills
              through hands-on experience.
            </p>

            <a
              href="#projects"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#BD8584] pb-2 text-sm font-semibold text-[#59483E] transition-all duration-300 hover:gap-5 hover:text-[#BD8584] sm:mt-9"
            >
              Explore my work
              <ArrowUpRight size={18} />
            </a>
          </motion.div>

          {/* About Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {aboutCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className={`group rounded-2xl border border-[#E9D8BB] bg-[#FAF5EE] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#59483E]/5 sm:p-7 lg:p-8 ${
                    card.wide ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#BD8584]/10 transition-colors duration-300 group-hover:bg-[#BD8584]/20 sm:mb-6">
                    <Icon
                      size={25}
                      className="text-[#BD8584]"
                    />
                  </div>

                  <h3 className="font-serif text-xl text-[#59483E] sm:text-2xl">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#927F72]">
                    {card.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* My Approach */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col gap-6 border-t border-[#E9D8BB] pt-8 sm:mt-20 sm:pt-10 md:flex-row md:items-center md:justify-between md:gap-10"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <Sparkles size={20} className="text-[#BD8584]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#BD8584]">
                My Approach
              </p>
            </div>

            <h3 className="font-serif text-2xl leading-snug text-[#59483E] sm:text-3xl md:text-4xl">
              Learn continuously.
              <span className="italic text-[#BD8584]">
                {" "}Build consistently.
              </span>
            </h3>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#927F72]">
            I believe in learning through practice, building
            meaningful projects, and improving a little every day.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
