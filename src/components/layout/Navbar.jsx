import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  FaBars,
  FaChartLine,
  FaCode,
  FaHistory,
  FaHome,
  FaMedal,
  FaPlay,
  FaTerminal,
  FaTimes,
  FaTrophy,
  FaUser,
} from "react-icons/fa";

/*
|--------------------------------------------------------------------------
| IMPORTANT
|--------------------------------------------------------------------------
| Keep this array in the same order as the sections inside Home.jsx:
|
| home
| dashboard
| profile
| achievements
| categories
| history
|--------------------------------------------------------------------------
*/

const navigationItems = [
  {
    id: "home",
    label: "Home",
    shortLabel: "Home",
    icon: FaHome,
  },
  {
    id: "dashboard",
    label: "Dashboard",
    shortLabel: "Dashboard",
    icon: FaChartLine,
  },
  {
    id: "profile",
    label: "Profile",
    shortLabel: "Profile",
    icon: FaUser,
  },
  {
    id: "achievements",
    label: "Achievements",
    shortLabel: "Badges",
    icon: FaMedal,
  },
  {
    id: "categories",
    label: "Quizzes",
    shortLabel: "Quizzes",
    icon: FaTrophy,
  },
  {
    id: "history",
    label: "History",
    shortLabel: "History",
    icon: FaHistory,
  },
];

const FLOATING_NAVBAR_OFFSET = 108;
const DOCKED_NAVBAR_OFFSET = 78;
const SCROLL_LOCK_DURATION = 900;

function Navbar({
  darkMode,
  setDarkMode,
  onStartQuiz,
}) {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  const [
    activeSection,
    setActiveSection,
  ] = useState("home");

  /*
   * While smooth scrolling after a navigation click,
   * IntersectionObserver may briefly detect another section.
   * This ref temporarily locks the clicked navigation item.
   */
  const clickedSectionRef =
    useRef(null);

  const clickLockTimerRef =
    useRef(null);

  const observerRef =
    useRef(null);

  const {
    scrollY,
    scrollYProgress,
  } = useScroll();

  /*
  |--------------------------------------------------------------------------
  | Scroll-based navbar transformation
  |--------------------------------------------------------------------------
  */

  const navbarProgress =
    useTransform(
      scrollY,
      [0, 120],
      [0, 1],
    );

  const smoothNavbarProgress =
    useSpring(
      navbarProgress,
      {
        stiffness: 150,
        damping: 25,
        mass: 0.42,
      },
    );

  const smoothPageProgress =
    useSpring(
      scrollYProgress,
      {
        stiffness: 120,
        damping: 28,
        mass: 0.35,
      },
    );

  const headerPaddingX =
    useTransform(
      smoothNavbarProgress,
      [0, 1],
      [20, 0],
    );

  const headerPaddingTop =
    useTransform(
      smoothNavbarProgress,
      [0, 1],
      [18, 0],
    );

  const navbarRadius =
    useTransform(
      smoothNavbarProgress,
      [0, 1],
      [18, 0],
    );

  const navbarPaddingY =
    useTransform(
      smoothNavbarProgress,
      [0, 1],
      [13, 10],
    );

  const logoScale =
    useTransform(
      smoothNavbarProgress,
      [0, 1],
      [1, 0.92],
    );

  const brandTextOpacity =
    useTransform(
      smoothNavbarProgress,
      [0, 0.8, 1],
      [1, 0.75, 0],
    );

  const brandTextWidth =
    useTransform(
      smoothNavbarProgress,
      [0, 1],
      [142, 0],
    );

  const glowOpacity =
    useTransform(
      smoothNavbarProgress,
      [0, 1],
      [1, 0],
    );

  useMotionValueEvent(
    scrollY,
    "change",
    (latest) => {
      setScrolled(
        latest > 36,
      );
    },
  );

  /*
  |--------------------------------------------------------------------------
  | Accurate active section detection
  |--------------------------------------------------------------------------
  */

  const setupSectionObserver =
    useCallback(() => {
      if (
        observerRef.current
      ) {
        observerRef.current.disconnect();
      }

      const availableSections =
        navigationItems
          .map((item) =>
            document.getElementById(
              item.id,
            ),
          )
          .filter(Boolean);

      if (
        availableSections.length ===
        0
      ) {
        return;
      }

      /*
       * The large negative bottom margin means the active section
       * is selected near the top area below the navbar.
       */
      const observer =
        new IntersectionObserver(
          (entries) => {
            if (
              clickedSectionRef.current
            ) {
              return;
            }

            const visibleEntries =
              entries
                .filter(
                  (entry) =>
                    entry.isIntersecting,
                )
                .sort(
                  (
                    first,
                    second,
                  ) =>
                    Math.abs(
                      first.boundingClientRect
                        .top,
                    ) -
                    Math.abs(
                      second.boundingClientRect
                        .top,
                    ),
                );

            if (
              visibleEntries.length >
              0
            ) {
              setActiveSection(
                visibleEntries[0]
                  .target.id,
              );

              return;
            }

            /*
             * Fallback for very short sections:
             * select the last section whose top passed the navbar.
             */
            const navbarOffset =
              scrolled
                ? DOCKED_NAVBAR_OFFSET
                : FLOATING_NAVBAR_OFFSET;

            const currentSection =
              availableSections
                .map((element) => ({
                  id: element.id,

                  top:
                    element.getBoundingClientRect()
                      .top,
                }))
                .filter(
                  (section) =>
                    section.top <=
                    navbarOffset + 40,
                )
                .sort(
                  (
                    first,
                    second,
                  ) =>
                    second.top -
                    first.top,
                )[0];

            if (currentSection) {
              setActiveSection(
                currentSection.id,
              );
            }
          },
          {
            root: null,

            rootMargin:
              "-86px 0px -68% 0px",

            threshold: [
              0,
              0.05,
              0.15,
              0.3,
              0.5,
            ],
          },
        );

      availableSections.forEach(
        (section) => {
          observer.observe(
            section,
          );
        },
      );

      observerRef.current =
        observer;
    }, [scrolled]);

  useEffect(() => {
    setupSectionObserver();

    const handleResize = () => {
      setupSectionObserver();

      if (
        window.innerWidth >= 1280
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener(
      "resize",
      handleResize,
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize,
      );

      if (
        observerRef.current
      ) {
        observerRef.current.disconnect();
      }
    };
  }, [
    setupSectionObserver,
  ]);

  /*
  |--------------------------------------------------------------------------
  | Detect bottom of page
  |--------------------------------------------------------------------------
  | IntersectionObserver can sometimes keep the second-last short section
  | active at the bottom. This ensures History becomes active at page end.
  */

  useEffect(() => {
    const handlePageEnd = () => {
      if (
        clickedSectionRef.current
      ) {
        return;
      }

      const viewportBottom =
        window.innerHeight +
        window.scrollY;

      const pageHeight =
        document.documentElement
          .scrollHeight;

      if (
        viewportBottom >=
        pageHeight - 12
      ) {
        setActiveSection(
          "history",
        );
      }
    };

    window.addEventListener(
      "scroll",
      handlePageEnd,
      {
        passive: true,
      },
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handlePageEnd,
      );
    };
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Mobile-menu behavior
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    document.body.style.overflow =
      menuOpen ? "hidden" : "";

    const handleEscape = (
      event,
    ) => {
      if (
        event.key ===
        "Escape"
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape,
    );

    return () => {
      document.body.style.overflow =
        "";

      window.removeEventListener(
        "keydown",
        handleEscape,
      );
    };
  }, [menuOpen]);

  /*
  |--------------------------------------------------------------------------
  | Cleanup timers
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    return () => {
      if (
        clickLockTimerRef.current
      ) {
        window.clearTimeout(
          clickLockTimerRef.current,
        );
      }
    };
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Navigation
  |--------------------------------------------------------------------------
  */

  const navigateToSection = (
    sectionId,
  ) => {
    const targetSection =
      document.getElementById(
        sectionId,
      );

    if (!targetSection) {
      console.warn(
        `Navbar section "${sectionId}" was not found.`,
      );

      return;
    }

    if (
      clickLockTimerRef.current
    ) {
      window.clearTimeout(
        clickLockTimerRef.current,
      );
    }

    clickedSectionRef.current =
      sectionId;

    setActiveSection(
      sectionId,
    );

    setMenuOpen(false);

    const navbarOffset =
      window.scrollY > 36
        ? DOCKED_NAVBAR_OFFSET
        : FLOATING_NAVBAR_OFFSET;

    const targetPosition =
      targetSection.getBoundingClientRect()
        .top +
      window.scrollY -
      navbarOffset;

    window.scrollTo({
      top: Math.max(
        targetPosition,
        0,
      ),

      behavior: "smooth",
    });

    /*
     * Release the active-item lock after smooth scrolling.
     */
    clickLockTimerRef.current =
      window.setTimeout(() => {
        clickedSectionRef.current =
          null;

        setupSectionObserver();
      }, SCROLL_LOCK_DURATION);
  };

  const handleThemeToggle = () => {
    if (
      typeof setDarkMode !==
      "function"
    ) {
      return;
    }

    setDarkMode(
      (previous) =>
        !previous,
    );
  };

  const handleStartQuiz = () => {
    if (
      typeof onStartQuiz ===
      "function"
    ) {
      onStartQuiz();
    }

    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{
          y: -90,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 125,
          damping: 19,
        }}
        style={{
          paddingLeft:
            headerPaddingX,

          paddingRight:
            headerPaddingX,

          paddingTop:
            headerPaddingTop,
        }}
        className="fixed inset-x-0 top-0 z-[100]"
      >
        {/* Page scroll progress */}
        <motion.div
          style={{
            scaleX:
              smoothPageProgress,
          }}
          className="absolute left-0 top-0 h-[3px] w-full origin-left bg-gradient-to-r from-[#8dfb56] via-[#65d8ff] to-[#c8a5ff]"
        />

        <motion.nav
          style={{
            borderRadius:
              navbarRadius,

            paddingTop:
              navbarPaddingY,

            paddingBottom:
              navbarPaddingY,
          }}
          className={`relative mx-auto flex w-full items-center justify-between overflow-hidden border px-4 transition-colors duration-300 sm:px-5 ${
            scrolled
              ? "max-w-none border-x-0 border-t-0 border-[var(--border)] bg-[var(--page-bg)]/95 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-2xl"
              : "max-w-7xl border-[var(--border)] bg-[var(--panel-bg)] shadow-[var(--shadow-small)] backdrop-blur-xl"
          }`}
        >
          {/* Decorative navbar glows */}
          <motion.div
            style={{
              opacity:
                glowOpacity,
            }}
            className="pointer-events-none absolute -left-16 -top-20 h-44 w-44 rounded-full bg-[#8dfb56]/10 blur-3xl"
          />

          <motion.div
            style={{
              opacity:
                glowOpacity,
            }}
            className="pointer-events-none absolute -bottom-24 right-1/4 h-48 w-48 rounded-full bg-[#65d8ff]/10 blur-3xl"
          />

          {/* Brand */}
          <button
            type="button"
            onClick={() =>
              navigateToSection(
                "home",
              )
            }
            className="group relative z-10 flex shrink-0 items-center gap-3"
            aria-label="Go to home"
          >
            <motion.div
              style={{
                scale:
                  logoScale,
              }}
              whileHover={{
                scale: 1.06,
                rotate: 3,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#8dfb56]/35 bg-[#8dfb56]/10 text-lg text-[#4fb728] shadow-[0_8px_25px_rgba(141,251,86,0.12)] dark:text-[#8dfb56]"
            >
              <FaCode />

              <span className="pointer-events-none absolute inset-x-2 bottom-1 h-px bg-[#8dfb56]/40" />
            </motion.div>

            <motion.div
              style={{
                width:
                  brandTextWidth,

                opacity:
                  brandTextOpacity,
              }}
              className="hidden origin-left overflow-hidden whitespace-nowrap text-left sm:block"
            >
              <p className="text-lg font-black leading-none text-[var(--text-primary)]">
                Quiz
                <span className="text-[#4fb728] dark:text-[#8dfb56]">
                  Master
                </span>
              </p>

              <p className="mt-1 font-terminal text-[9px] font-black uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Challenge terminal
              </p>
            </motion.div>
          </button>

          {/* Desktop navigation */}
          <div className="relative z-10 hidden items-center gap-1 xl:flex">
            {navigationItems.map(
              (item) => {
                const Icon =
                  item.icon;

                const isActive =
                  activeSection ===
                  item.id;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      navigateToSection(
                        item.id,
                      )
                    }
                    whileHover={{
                      y: -2,
                    }}
                    whileTap={{
                      scale: 0.96,
                    }}
                    aria-current={
                      isActive
                        ? "page"
                        : undefined
                    }
                    className={`relative flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-bold transition-colors ${
                      isActive
                        ? "text-[#4fb728] dark:text-[#8dfb56]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--panel-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-navbar-item"
                        className="absolute inset-0 rounded-lg border border-[#8dfb56]/25 bg-[#8dfb56]/10 shadow-[inset_0_0_18px_rgba(141,251,86,0.04)]"
                        transition={{
                          type: "spring",
                          stiffness: 430,
                          damping: 32,
                        }}
                      />
                    )}

                    <motion.span
                      animate={
                        isActive
                          ? {
                              scale: [
                                1,
                                1.13,
                                1,
                              ],
                            }
                          : {
                              scale: 1,
                            }
                      }
                      transition={{
                        duration: 1.8,

                        repeat:
                          isActive
                            ? Infinity
                            : 0,

                        repeatDelay: 0.8,
                      }}
                      className="relative"
                    >
                      <Icon className="text-xs" />
                    </motion.span>

                    <span className="relative">
                      {item.label}
                    </span>

                    {isActive && (
                      <motion.span
                        layoutId="active-navbar-dot"
                        className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#8dfb56] shadow-[0_0_8px_#8dfb56]"
                      />
                    )}
                  </motion.button>
                );
              },
            )}
          </div>

          {/* Navbar actions */}
          <div className="relative z-10 flex shrink-0 items-center gap-2">
            <motion.button
              type="button"
              onClick={
                handleThemeToggle
              }
              whileHover={{
                y: -2,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.95,
              }}
              aria-label={
                darkMode
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                darkMode
                  ? "Light mode"
                  : "Dark mode"
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--panel-muted)] text-lg text-[var(--text-primary)] transition hover:border-[#8dfb56]/35"
            >
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.span
                  key={
                    darkMode
                      ? "light"
                      : "dark"
                  }
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.6,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.6,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  {darkMode
                    ? "☀"
                    : "◐"}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              onClick={
                handleStartQuiz
              }
              whileHover={{
                y: -2,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="group relative hidden items-center gap-2 overflow-hidden rounded-lg border border-[#8dfb56]/40 bg-[#8dfb56] px-4 py-2.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#091206] shadow-[0_8px_28px_rgba(141,251,86,0.2)] sm:flex"
            >
              <motion.span
                animate={{
                  x: [
                    "-170%",
                    "270%",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                }}
                className="pointer-events-none absolute inset-y-0 w-10 rotate-12 bg-white/35 blur-md"
              />

              <FaPlay className="relative" />

              <span className="relative">
                Start
              </span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() =>
                setMenuOpen(
                  (previous) =>
                    !previous,
                )
              }
              whileTap={{
                scale: 0.94,
              }}
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={
                menuOpen
              }
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--panel-muted)] text-[var(--text-primary)] transition hover:border-[#8dfb56]/35 xl:hidden"
            >
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.span
                  key={
                    menuOpen
                      ? "close"
                      : "menu"
                  }
                  initial={{
                    opacity: 0,
                    rotate: -90,
                    scale: 0.65,
                  }}
                  animate={{
                    opacity: 1,
                    rotate: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    rotate: 90,
                    scale: 0.65,
                  }}
                  transition={{
                    duration: 0.18,
                  }}
                >
                  {menuOpen ? (
                    <FaTimes />
                  ) : (
                    <FaBars />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.nav>
      </motion.header>

      {/* Mobile navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            onClick={() =>
              setMenuOpen(false)
            }
            className="fixed inset-0 z-[90] overflow-y-auto bg-black/80 px-4 pb-8 pt-24 backdrop-blur-lg xl:hidden"
          >
            <motion.div
              initial={{
                opacity: 0,
                y: -28,
                scale: 0.94,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -22,
                scale: 0.96,
              }}
              transition={{
                type: "spring",
                stiffness: 190,
                damping: 21,
              }}
              onClick={(event) =>
                event.stopPropagation()
              }
              className="terminal-panel relative mx-auto max-w-lg overflow-hidden rounded-2xl"
            >
              <div className="noise-layer" />

              <div className="relative flex items-center justify-between border-b border-[#8dfb56]/15 px-5 py-4">
                <div className="flex items-center gap-3 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                  <FaTerminal />

                  navigation.menu
                </div>

                <span className="flex items-center gap-2 rounded-full border border-[#38d890]/20 bg-[#38d890]/10 px-3 py-1.5 font-terminal text-[9px] font-black uppercase tracking-[0.08em] text-[#38d890]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38d890]" />

                  Online
                </span>
              </div>

              <div className="relative p-4">
                <div className="space-y-2">
                  {navigationItems.map(
                    (
                      item,
                      index,
                    ) => {
                      const Icon =
                        item.icon;

                      const isActive =
                        activeSection ===
                        item.id;

                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          initial={{
                            opacity: 0,
                            x: -20,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            delay:
                              index *
                              0.045,
                          }}
                          onClick={() =>
                            navigateToSection(
                              item.id,
                            )
                          }
                          whileTap={{
                            scale: 0.98,
                          }}
                          aria-current={
                            isActive
                              ? "page"
                              : undefined
                          }
                          className={`relative flex w-full items-center gap-4 overflow-hidden rounded-xl border px-4 py-3.5 text-left font-bold transition ${
                            isActive
                              ? "border-[#8dfb56]/35 bg-[#8dfb56]/10 text-[#8dfb56]"
                              : "border-white/5 bg-white/[0.025] text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="mobile-active-navbar-item"
                              className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#8dfb56] shadow-[0_0_10px_#8dfb56]"
                            />
                          )}

                          <div
                            className={`relative flex h-10 w-10 items-center justify-center rounded-lg border ${
                              isActive
                                ? "border-[#8dfb56]/30 bg-[#8dfb56]/10"
                                : "border-white/10 bg-black/20"
                            }`}
                          >
                            <Icon />
                          </div>

                          <div className="relative flex-1">
                            <p>
                              {
                                item.label
                              }
                            </p>

                            <p className="mt-1 font-terminal text-[8px] font-black uppercase tracking-[0.12em] opacity-50">
                              section/
                              {item.id}
                            </p>
                          </div>

                          {isActive && (
                            <span className="h-2 w-2 rounded-full bg-[#8dfb56] shadow-[0_0_8px_#8dfb56]" />
                          )}
                        </motion.button>
                      );
                    },
                  )}
                </div>

                <motion.button
                  type="button"
                  onClick={
                    handleStartQuiz
                  }
                  whileTap={{
                    scale: 0.98,
                  }}
                  className="mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-[#8dfb56]/40 bg-[#8dfb56] px-5 py-4 font-terminal text-xs font-black uppercase tracking-[0.1em] text-[#091206]"
                >
                  <FaPlay />

                  Launch challenge
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;