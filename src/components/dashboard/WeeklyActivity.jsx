import { useMemo } from "react";

import { motion } from "framer-motion";

import {
  FaCalendarAlt,
  FaChartLine,
  FaFire,
  FaTerminal,
} from "react-icons/fa";

function WeeklyActivity({
  history = [],
}) {
  const weeklyData = useMemo(
    () =>
      createWeeklyActivity(
        history,
      ),
    [history],
  );

  const maximumAttempts =
    Math.max(
      1,
      ...weeklyData.map(
        (day) => day.attempts,
      ),
    );

  const totalThisWeek =
    weeklyData.reduce(
      (total, day) =>
        total + day.attempts,
      0,
    );

  const activeDays =
    weeklyData.filter(
      (day) =>
        day.attempts > 0,
    ).length;

  const strongestDay =
    weeklyData.reduce(
      (best, current) =>
        current.attempts >
        best.attempts
          ? current
          : best,
      weeklyData[0],
    );

  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 22,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: 0.5,
      }}
      className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--panel-bg)] shadow-[var(--shadow-small)] backdrop-blur-xl"
    >
      <div className="border-b border-[var(--border)] px-5 py-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#65d8ff]/25 bg-[#65d8ff]/8 text-[#168fbd] dark:text-[#65d8ff]">
              <FaTerminal />
            </div>

            <div>
              <p className="font-terminal text-[10px] font-black uppercase tracking-[0.15em] text-[var(--text-muted)]">
                activity_monitor.log
              </p>

              <h3 className="mt-1 text-xl font-black">
                Weekly activity monitor
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--panel-muted)] px-4 py-3">
            <FaChartLine className="text-[#168fbd] dark:text-[#65d8ff]" />

            <div>
              <p className="font-terminal text-lg font-black">
                {totalThisWeek}
              </p>

              <p className="font-terminal text-[8px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">
                weekly attempts
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="grid gap-3 sm:grid-cols-3">
          <ActivitySummary
            label="Attempts"
            value={totalThisWeek}
            accent="#65d8ff"
          />

          <ActivitySummary
            label="Active days"
            value={`${activeDays}/7`}
            accent="#8dfb56"
          />

          <ActivitySummary
            label="Strongest day"
            value={
              strongestDay?.attempts >
              0
                ? strongestDay.label
                : "--"
            }
            accent="#ffad55"
          />
        </div>

        <div className="mt-7 rounded-xl border border-[var(--border)] bg-[var(--panel-muted)] p-4 sm:p-6">
          <div className="flex h-56 items-end justify-between gap-2 sm:gap-4">
            {weeklyData.map(
              (
                day,
                index,
              ) => {
                const height =
                  day.attempts === 0
                    ? 5
                    : Math.max(
                        18,
                        (day.attempts /
                          maximumAttempts) *
                          100,
                      );

                const isToday =
                  day.isToday;

                return (
                  <div
                    key={day.dateKey}
                    className="flex min-w-0 flex-1 flex-col items-center justify-end"
                  >
                    <p
                      className={`mb-2 font-terminal text-xs font-black ${
                        day.attempts > 0
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {day.attempts}
                    </p>

                    <div className="relative flex h-36 w-full max-w-12 items-end overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--page-bg)]">
                      <motion.div
                        initial={{
                          height: 0,
                        }}
                        whileInView={{
                          height: `${height}%`,
                        }}
                        viewport={{
                          once: true,
                        }}
                        transition={{
                          delay:
                            index * 0.07,
                          duration: 0.7,
                          ease: "easeOut",
                        }}
                        className={`relative w-full ${
                          isToday
                            ? "bg-[#ffad55]"
                            : day.attempts >
                                0
                              ? "bg-[#8dfb56]"
                              : "bg-[var(--border-strong)]"
                        }`}
                      >
                        {day.attempts >
                          0 && (
                          <div className="absolute inset-0 bg-[linear-gradient(to_top,transparent,rgba(255,255,255,0.3))]" />
                        )}
                      </motion.div>
                    </div>

                    <p
                      className={`mt-3 font-terminal text-[9px] font-black uppercase tracking-[0.08em] ${
                        isToday
                          ? "text-[#ffad55]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {day.label}
                    </p>

                    {isToday && (
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#ffad55] shadow-[0_0_8px_#ffad55]" />
                    )}
                  </div>
                );
              },
            )}
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#ffad55]/20 bg-[#ffad55]/7 p-4 text-[#d7771f] dark:text-[#ffad55]">
          <FaFire className="mt-0.5 shrink-0" />

          <p className="font-terminal text-xs font-bold leading-6">
            &gt; Complete at least one quiz each
            day to improve your consistency
            streak.
          </p>
        </div>
      </div>
    </motion.section>
  );
}

function ActivitySummary({
  label,
  value,
  accent,
}) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--panel-muted)] p-4">
      <p className="font-terminal text-[9px] font-black uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </p>

      <p
        className="mt-3 font-terminal text-2xl font-black"
        style={{
          color: accent,
        }}
      >
        {value}
      </p>
    </div>
  );
}

function createWeeklyActivity(
  history,
) {
  const result = [];
  const today = new Date();

  const todayKey =
    toLocalDateKey(today);

  for (
    let offset = 6;
    offset >= 0;
    offset -= 1
  ) {
    const date =
      new Date(today);

    date.setHours(
      0,
      0,
      0,
      0,
    );

    date.setDate(
      today.getDate() -
        offset,
    );

    const dateKey =
      toLocalDateKey(date);

    const attempts =
      history.filter(
        (attempt) => {
          if (
            !attempt?.completedAt
          ) {
            return false;
          }

          const attemptDate =
            new Date(
              attempt.completedAt,
            );

          if (
            Number.isNaN(
              attemptDate.getTime(),
            )
          ) {
            return false;
          }

          return (
            toLocalDateKey(
              attemptDate,
            ) === dateKey
          );
        },
      ).length;

    result.push({
      dateKey,
      attempts,
      isToday:
        dateKey === todayKey,

      label:
        date.toLocaleDateString(
          "en-US",
          {
            weekday: "short",
          },
        ),
    });
  }

  return result;
}

function toLocalDateKey(date) {
  const year =
    date.getFullYear();

  const month = String(
    date.getMonth() + 1,
  ).padStart(2, "0");

  const day = String(
    date.getDate(),
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default WeeklyActivity;