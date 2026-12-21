
import { motion } from "framer-motion";
import judiprofile from "../assets/judiprofile.jpeg";
import {
  ArrowUpRight,
  ArrowDown,
  Code2,
  Link,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-24 pt-36 lg:px-16"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-32 h-72 w-72 rounded-full bg-[#E9D8BB]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-[#BD8584]/10 blur-3xl" />

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-16 lg:grid-cols-2">

        {/* Introduction */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10"
        >
          <div className="mb-10 flex items-center gap-4">
            <span className="h-[1px] w-12 bg-rose" />
            <p className="text-[10px] font-semibold tracking-[4px] text-rose">
              WELCOME TO MY WORLD
            </p>
          </div>

          <p className="mb-4 font-serif text-2xl text-muted">
            Hello, I'm
          </p>

          <h1 className="font-serif text-[clamp(3.5rem,7vw,6.5rem)] font-medium leading-[1.05] tracking-tight">
            Judith
            <br />
            <span className="italic text-rose">
              Joshitha.
            </span>
          </h1>

          <div className="mt-9 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-rose" />
            <p className="text-sm font-semibold tracking-wide">
              Aspiring Software Developer
            </p>
          </div>

          <p className="mt-7 max-w-xl text-[15px] leading-8 text-muted">
            I'm currently focused on frontend development,
            building responsive websites and exploring modern
            web technologies. I'm also learning Python and
            strengthening my programming fundamentals, with
            a long-term goal of becoming a Python Developer.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-4 bg-brown px-8 py-5 text-xs tracking-wide text-white transition-all duration-300 hover:bg-rose"
            >
              EXPLORE MY WORK
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-3 border border-vintage px-8 py-5 text-xs tracking-wide transition-all duration-300 hover:bg-white"
            >
              MORE ABOUT ME
              <ArrowDown size={15} />
            </a>
          </div>

          {/* Social Links */}

          <div className="mt-16 flex items-center gap-7">
            <span className="text-[9px] tracking-[3px] text-muted">
              CONNECT WITH ME
            </span>

            <a
              href="https://github.com/judithjoshitha01"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-brown transition hover:text-rose"
            >
              <Code2 size={19} />
            </a>

            <a
              href="https://in.linkedin.com/in/judith-joshitha-126328397"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-brown transition hover:text-rose"
            >
              <Link size={19} />
            </a>
          </div>
        </motion.div>

        {/* Creative Profile Composition */}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex min-h-[570px] items-center justify-center"
        >
          {/* Large background circle */}
          <div className="absolute h-[390px] w-[390px] rounded-full bg-[#E9D8BB]/60 md:h-[470px] md:w-[470px]" />

          {/* Decorative outline */}
          <div className="absolute h-[440px] w-[440px] rotate-[-12deg] rounded-[42%] border border-rose/50 md:h-[520px] md:w-[520px]" />

          <div className="absolute h-[430px] w-[430px] rotate-[12deg] rounded-[45%] border border-dashed border-vintage md:h-[500px] md:w-[500px]" />

          {/* Decorative circles */}
          <div className="absolute left-10 top-16 h-16 w-16 rounded-full bg-[#BD8584]/20 blur-sm" />

          <div className="absolute bottom-16 right-12 h-24 w-24 rounded-full bg-[#E9D8BB] opacity-70" />

          {/* Profile Photo */}
          <div className="relative z-10 h-[310px] w-[310px] overflow-hidden rounded-full border-[10px] border-white shadow-[0_25px_70px_rgba(89,72,62,0.20)] md:h-[390px] md:w-[390px]">
            <img
              src={judiprofile}
              alt="Judith Joshitha"
              className="h-full w-full rounded-full object-cover object-center"
            />
          </div>

          {/* Floating Name Label */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute left-0 top-24 z-20 rounded-2xl border border-white/80 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md md:left-[-10px]"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-rose" />
              <span className="text-[9px] font-semibold tracking-[2px] text-muted">
                A LITTLE INTRO
              </span>
            </div>
            <p className="mt-2 font-serif text-lg text-brown">
              Hello, I'm Judith!
            </p>
          </motion.div>

          {/* Floating Journey Card */}
          <motion.div
            animate={{ y: [0, 9, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute bottom-16 right-0 z-20 rounded-2xl border border-white bg-white/95 px-6 py-5 shadow-xl backdrop-blur-md md:right-[-10px]"
          >
            <p className="font-serif text-lg text-brown">
              My Journey
            </p>
            <p className="mt-2 text-[9px] tracking-[2px] text-muted">
              LEARN · BUILD · GROW
            </p>
          </motion.div>

          {/* Small decorative element */}
          <div className="absolute right-12 top-12 z-20 flex h-12 w-12 rotate-12 items-center justify-center rounded-xl bg-[#BD8584] text-white shadow-lg">
            <Sparkles size={21} />
          </div>

          <span className="absolute bottom-5 left-8 font-serif text-sm italic text-muted">
            Always becoming...
          </span>
        </motion.div>
      </div>

      {/* Bottom Labels */}

      <div className="absolute bottom-7 left-6 right-6 flex items-center justify-between lg:left-16 lg:right-16">
        <span className="text-[9px] tracking-[3px] text-muted">
          SCROLL TO EXPLORE
        </span>

        <span className="text-[9px] tracking-[3px] text-muted">
          PORTFOLIO — 2026
        </span>
      </div>
    </section>
  );
}
