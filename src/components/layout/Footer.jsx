import { motion } from "framer-motion";

import {
  FaArrowUp,
  FaCode,
  FaGithub,
  FaHeart,
  FaLinkedinIn,
  FaTerminal,
} from "react-icons/fa";

function Footer() {
  const currentYear =
    new Date().getFullYear();

  const scrollTo = (
    sectionId,
  ) => {
    const element =
      document.getElementById(
        sectionId,
      );

    if (!element) {
      return;
    }

    window.scrollTo({
      top:
        element.offsetTop -
        80,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--page-bg-soft)] text-[var(--text-primary)]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(141,251,86,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(141,251,86,0.025)_1px,transparent_1px)] bg-[size:42px_42px]" />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="terminal-panel overflow-hidden rounded-2xl">
          <div className="flex items-center gap-4 border-b border-[#8dfb56]/15 px-5 py-4">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-[#ff675f]" />
              <span className="h-3 w-3 rounded-full bg-[#ffbd45]" />
              <span className="h-3 w-3 rounded-full bg-[#38d890]" />
            </div>

            <span className="font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
              footer.sh
            </span>
          </div>

          <div className="grid gap-10 p-6 lg:grid-cols-[1.35fr_0.65fr_0.65fr] lg:p-9">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#8dfb56]/30 bg-[#8dfb56]/10 text-xl text-[#8dfb56]">
                  <FaCode />
                </div>

                <div>
                  <p className="text-xl font-black text-white">
                    QuizMaster
                  </p>

                  <p className="mt-1 font-terminal text-[10px] font-black uppercase tracking-[0.15em] text-[#8dfb56]">
                    Developer learning terminal
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                Practice frontend concepts,
                complete timed challenges and
                transform every quiz attempt
                into measurable progress.
              </p>

              <div className="mt-6 flex gap-3">
                <SocialLink
                  icon={FaGithub}
                  label="GitHub"
                  href="https://github.com/devjit1520"
                />

                <SocialLink
                  icon={FaLinkedinIn}
                  label="LinkedIn"
                  href="https://www.linkedin.com/"
                />
              </div>
            </div>

            <FooterLinks
              title="Navigation"
              links={[
                {
                  label: "Dashboard",
                  target:
                    "dashboard",
                },
                {
                  label: "Quizzes",
                  target:
                    "categories",
                },
                {
                  label: "Achievements",
                  target:
                    "achievements",
                },
                {
                  label: "History",
                  target:
                    "history",
                },
              ]}
              onNavigate={
                scrollTo
              }
            />

            <div>
              <p className="font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#8dfb56]">
                System
              </p>

              <div className="mt-5 space-y-3 font-terminal text-sm text-slate-400">
                <p>
                  <span className="text-[#8dfb56]">
                    &gt;
                  </span>{" "}
                  React
                </p>

                <p>
                  <span className="text-[#8dfb56]">
                    &gt;
                  </span>{" "}
                  Tailwind CSS
                </p>

                <p>
                  <span className="text-[#8dfb56]">
                    &gt;
                  </span>{" "}
                  Framer Motion
                </p>

                <p>
                  <span className="text-[#8dfb56]">
                    &gt;
                  </span>{" "}
                  LocalStorage
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-white/10 px-6 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {currentYear} QuizMaster.
              All systems operational.
            </p>

            <p className="flex items-center gap-2">
              Built with
              <FaHeart className="text-[#ff675f]" />
              by Devjit Mondal
            </p>
          </div>
        </div>

        <motion.button
          type="button"
          onClick={() =>
            scrollTo("home")
          }
          whileHover={{
            y: -4,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="mx-auto mt-8 flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel-bg)] px-4 py-3 font-terminal text-xs font-black uppercase tracking-[0.1em] text-[var(--text-secondary)]"
        >
          <FaArrowUp />

          Back to top
        </motion.button>
      </div>
    </footer>
  );
}

function FooterLinks({
  title,
  links,
  onNavigate,
}) {
  return (
    <div>
      <p className="font-terminal text-xs font-black uppercase tracking-[0.15em] text-[#8dfb56]">
        {title}
      </p>

      <div className="mt-5 space-y-3">
        {links.map((link) => (
          <button
            key={link.label}
            type="button"
            onClick={() =>
              onNavigate(
                link.target,
              )
            }
            className="block font-terminal text-sm text-slate-400 transition hover:translate-x-1 hover:text-[#8dfb56]"
          >
            <span className="mr-2 text-[#8dfb56]">
              &gt;
            </span>

            {link.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SocialLink({
  icon: Icon,
  label,
  href,
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      whileHover={{
        y: -3,
      }}
      className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.035] text-slate-400 transition hover:border-[#8dfb56]/30 hover:text-[#8dfb56]"
    >
      <Icon />
    </motion.a>
  );
}

export default Footer;