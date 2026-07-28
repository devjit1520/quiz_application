import {
  useEffect,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  FaCheck,
  FaKeyboard,
  FaSave,
  FaTerminal,
  FaTimes,
  FaUser,
} from "react-icons/fa";

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 32;

function EditProfileModal({
  open,
  profile,
  onClose,
  onSave,
}) {
  const [name, setName] =
    useState("");

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    setName(
      profile?.name ||
        "Quiz Player",
    );

    setError("");
  }, [
    open,
    profile?.name,
  ]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const handleKeyDown = (
      event,
    ) => {
      if (
        event.key ===
        "Escape"
      ) {
        onClose();
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    document.body.style.overflow =
      "hidden";

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );

      document.body.style.overflow =
        "";
    };
  }, [onClose, open]);

  const normalizedName =
    name.trim();

  const nameValid =
    normalizedName.length >=
      MIN_NAME_LENGTH &&
    normalizedName.length <=
      MAX_NAME_LENGTH;

  const handleSubmit = (
    event,
  ) => {
    event.preventDefault();

    if (
      normalizedName.length <
      MIN_NAME_LENGTH
    ) {
      setError(
        `Name must contain at least ${MIN_NAME_LENGTH} characters.`,
      );

      return;
    }

    if (
      normalizedName.length >
      MAX_NAME_LENGTH
    ) {
      setError(
        `Name cannot exceed ${MAX_NAME_LENGTH} characters.`,
      );

      return;
    }

    if (
      typeof onSave ===
      "function"
    ) {
      onSave(
        normalizedName,
      );
    }
  };

  return (
    <AnimatePresence>
      {open && (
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
          onClick={onClose}
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 px-5 py-8 backdrop-blur-md"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 28,
              scale: 0.94,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 22,
              scale: 0.96,
            }}
            transition={{
              type: "spring",
              stiffness: 190,
              damping: 22,
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
            className="terminal-panel relative w-full max-w-lg overflow-hidden rounded-2xl"
          >
            <div className="noise-layer" />

            {/* Header */}
            <div className="relative flex items-center justify-between border-b border-[#8dfb56]/15 px-5 py-4">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff675f]" />
                  <span className="h-3 w-3 rounded-full bg-[#ffbd45]" />
                  <span className="h-3 w-3 rounded-full bg-[#38d890]" />
                </div>

                <span className="hidden h-5 w-px bg-white/10 sm:block" />

                <div className="flex items-center gap-2 font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                  <FaTerminal />

                  edit_profile.sh
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close profile editor"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition hover:border-[#ff675f]/30 hover:text-[#ff817a]"
              >
                <FaTimes />
              </button>
            </div>

            <form
              onSubmit={
                handleSubmit
              }
              className="relative p-6 sm:p-7"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#8dfb56]/25 bg-[#8dfb56]/8 text-xl text-[#8dfb56]">
                  <FaUser />
                </div>

                <div>
                  <p className="font-terminal text-xs font-black uppercase tracking-[0.14em] text-[#8dfb56]">
                    &gt; identity_update
                  </p>

                  <h2 className="mt-2 text-2xl font-black text-white">
                    Edit player identity
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Update the display name shown
                    across your dashboard,
                    profile and quiz results.
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <label
                  htmlFor="player-name"
                  className="font-terminal text-[10px] font-black uppercase tracking-[0.12em] text-slate-500"
                >
                  player_name
                </label>

                <div className="relative mt-3">
                  <FaKeyboard className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />

                  <input
                    id="player-name"
                    type="text"
                    autoFocus
                    value={name}
                    maxLength={
                      MAX_NAME_LENGTH
                    }
                    onChange={(event) => {
                      setName(
                        event.target.value,
                      );

                      if (error) {
                        setError("");
                      }
                    }}
                    placeholder="Enter player name"
                    className={`w-full rounded-xl border bg-white/[0.035] py-4 pl-12 pr-16 font-terminal text-sm font-bold text-white outline-none transition placeholder:text-slate-600 ${
                      error
                        ? "border-[#ff675f]/50 focus:border-[#ff675f]"
                        : "border-white/10 focus:border-[#8dfb56]/50 focus:bg-[#8dfb56]/5"
                    }`}
                  />

                  <span className="absolute right-4 top-1/2 -translate-y-1/2 font-terminal text-[9px] font-black text-slate-600">
                    {
                      normalizedName.length
                    }
                    /
                    {
                      MAX_NAME_LENGTH
                    }
                  </span>
                </div>

                {error ? (
                  <p className="mt-3 font-terminal text-xs font-bold text-[#ff817a]">
                    &gt; error: {error}
                  </p>
                ) : (
                  <p className="mt-3 flex items-center gap-2 font-terminal text-[10px] font-bold text-slate-500">
                    <FaCheck className="text-[#38d890]" />

                    Use between{" "}
                    {MIN_NAME_LENGTH} and{" "}
                    {MAX_NAME_LENGTH} characters.
                  </p>
                )}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-slate-300 transition hover:bg-white/10"
                >
                  Cancel
                </button>

                <motion.button
                  type="submit"
                  disabled={
                    !nameValid
                  }
                  whileHover={
                    nameValid
                      ? {
                          y: -2,
                        }
                      : undefined
                  }
                  whileTap={
                    nameValid
                      ? {
                          scale: 0.98,
                        }
                      : undefined
                  }
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#8dfb56]/40 bg-[#8dfb56] px-5 py-3.5 font-terminal text-xs font-black uppercase tracking-[0.08em] text-[#091206] shadow-[0_10px_35px_rgba(141,251,86,0.18)] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <FaSave />

                  Save identity
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default EditProfileModal;