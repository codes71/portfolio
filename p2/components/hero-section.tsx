"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme-toggle";
import { activityFeed } from "@/lib/data/data";
import { HeroHighlight, SystemReadout, ActivityItem } from "@/lib/types";

const heroHighlights: HeroHighlight[] = [
  { label: "Commits (6 weeks)", value: "450+" },
  { label: "Features Shipped", value: "10" },
  { label: "Bug Fixes", value: "139" },
];

export default function HeroSection() {
  const [elapsed, setElapsed] = useState(0);
  const startTime = useMemo(() => Date.now(), []);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const timerValue = useMemo(() => {
    const totalSeconds = Math.floor(elapsed / 1000);
    const minutes = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  }, [elapsed]);

  const systemReadouts = useMemo<SystemReadout[]>(
    () => [
      { label: "Commits/Day", value: "10.4" },
      { label: "Longest Streak", value: "13 days" },
      { label: "Busiest Day", value: "Saturday" },
    ],
    []
  );

  return (
    <section id="top" className="py-4">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-border bg-card/80 ring-1 ring-primary/15 backdrop-blur"
        >
          <div className="border-b border-border/60 bg-secondary/20">
            <div className="px-8 py-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/40 bg-background">
                    <span className="text-sm font-semibold text-primary">
                      TK
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
                      Thura Kyaw
                    </p>
                    <p className="text-sm text-muted-foreground">
                      AI-Native Full-Stack Engineer
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
                    <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-primary" />
                    Open to Work
                  </div>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>
          <div className="px-8 py-12">
            <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr]">
              <motion.div
                initial={{ opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.1,
                }}
              >
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                      AI-Native Full-Stack Engineer
                    </span>
                    <h1 className="text-pretty text-2xl font-semibold leading-tight md:text-5xl">
                      I design systems, direct AI to build them, and ship
                      products end-to-end.
                    </h1>
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      Full-stack engineer with a background in managing 200+
                      people, now building AI-powered products using Claude Code
                      and Cursor as my implementation layer. I make the
                      architecture decisions, debug the hard problems, and direct
                      AI to write code. The judgment is mine.
                    </p>
                  </div>

                  <div>
                    <div className="grid gap-5 sm:grid-cols-3">
                      {heroHighlights.map((item: HeroHighlight) => (
                        <div
                          key={item.label}
                          className="rounded-2xl border border-border bg-secondary/20 p-4 shadow-sm shadow-primary/10"
                        >
                          <p className="text-2xl font-semibold text-primary">
                            {item.value}
                          </p>
                          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                            {item.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                        asChild
                      >
                        <Link href="#contact">Get in Touch</Link>
                      </Button>
                      <Link
                        href="#projects"
                        className="text-sm font-semibold uppercase tracking-[0.2em] text-primary transition hover:text-primary/80"
                      >
                        View Projects →
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 48 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                  delay: 0.22,
                }}
              >
                <div className="flex flex-col gap-6">
                  <div className="rounded-2xl border border-border/60 bg-secondary/25">
                    <div className="p-6">
                      <div className="flex flex-col gap-6">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                            Work Ethic
                          </p>
                          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                            Shipped 450+ commits across 5 repos in 37 active
                            days as a sole developer — zero production outages.
                          </p>
                        </div>
                        <div>
                          <div className="grid gap-4 sm:grid-cols-3">
                            {systemReadouts.map((item) => (
                              <div
                                key={item.label}
                                className="rounded-xl border border-border/50 bg-card/80 p-4"
                              >
                                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                  {item.label}
                                </p>
                                <p className="text-lg font-semibold text-primary">
                                  {item.value}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border/60 bg-secondary/25">
                    <div className="p-6">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                            Timeline
                          </p>
                          <Link
                            href="#experience"
                            className="text-xs font-semibold uppercase tracking-[0.2em] text-primary transition hover:text-primary/80"
                          >
                            Full experience
                          </Link>
                        </div>
                        {activityFeed
                          .filter(
                            (item): item is ActivityItem => item !== undefined
                          )
                          .map((item: ActivityItem) => (
                            <div
                              key={item.label}
                              className="flex items-center justify-between rounded-xl border border-border/40 bg-card/80 px-4 py-3"
                            >
                              <div>
                                <p className="text-sm font-semibold text-foreground">
                                  {item.label}
                                </p>
                                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                  {item.timestamp}
                                </p>
                              </div>
                              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                                {item.status}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
