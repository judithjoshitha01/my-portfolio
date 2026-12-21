
import { motion } from "framer-motion";
import {
  Mail,
  Terminal,
  ExternalLink,
  ArrowUpRight,
  Send,
} from "lucide-react";

const contactDetails = [
  {
    title: "Email Address",
    value: "judithjoshitha01@gmail.com",
    href: "mailto:judithjoshitha01@gmail.com",
    icon: Mail,
  },
  {
    title: "GitHub",
    value: "github.com/judithjoshitha01",
    href: "https://github.com/judithjoshitha01",
    icon: Terminal,
    external: true,
  },
  {
    title: "LinkedIn",
    value: "judith-joshitha",
    href: "https://in.linkedin.com/in/judith-joshitha-126328397",
    icon: ExternalLink,
    external: true,
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#FFFAF0] px-5 py-20 sm:px-8 sm:py-24 md:px-12 lg:px-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#BD8584] sm:text-sm sm:tracking-[0.3em]">
            Get in touch
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#59483E] sm:text-5xl md:text-6xl lg:text-7xl">
            Let's start a
            <br />
            <span className="italic text-[#BD8584]">
              conversation.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#927F72] sm:mt-6 sm:text-base sm:leading-8">
            Have an opportunity, an idea, or simply want to connect?
            I'd love to hear from you. Feel free to reach out through
            any of the platforms below.
          </p>
        </motion.div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">

          {/* Contact Message Card */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex min-h-[350px] flex-col justify-between rounded-2xl bg-[#59483E] p-7 text-[#FFFAF0] sm:min-h-[400px] sm:rounded-3xl sm:p-10 md:p-12"
          >
            <div>
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-[#E9D8BB] sm:mb-10">
                <Send size={25} />
              </div>

              <h3 className="font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
                Have something
                <br />
                in mind?
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#FFFAF0]/70 sm:mt-6 sm:leading-8">
                I'm open to connecting, sharing ideas, and exploring
                opportunities to learn and grow together.
              </p>
            </div>

            {/* Email Button */}
            <a
              href="mailto:judithjoshitha01@gmail.com?subject=Hello%20Judith&body=Hi%20Judith%2C%0A%0A"
              className="group mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-[#FFFAF0] px-6 py-4 text-xs font-semibold text-[#59483E] transition-all duration-300 hover:bg-[#F3DCE0] sm:px-7 sm:text-sm"
            >
              Send me an email

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          {/* Contact Details */}
          <div className="flex flex-col justify-center gap-4">
            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, x: 25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#E9D8BB] bg-[#FAF5EE] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#BD8584] hover:shadow-lg hover:shadow-[#59483E]/5 sm:gap-4 sm:p-7"
                >
                  <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3DCE0] text-[#BD8584] transition-colors group-hover:bg-[#E9D8BB]/60 sm:h-12 sm:w-12">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.15em] text-[#927F72] sm:text-xs">
                        {item.title}
                      </p>

                      <p className="mt-2 break-all text-xs font-semibold text-[#59483E] sm:text-sm md:text-base">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-[#927F72] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#BD8584]"
                  />
                </motion.a>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 border-t border-[#E9D8BB] pt-7 sm:mt-16 sm:pt-8">
          <p className="text-center text-xs leading-6 text-[#927F72] sm:text-sm">
            Every meaningful connection starts with a conversation.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Contact;
