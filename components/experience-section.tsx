"use client";

import { motion } from "framer-motion";
import { ExperienceData, EducationData, capabilities } from "@/lib/data/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-4">
      <div className="mx-auto w-full max-w-6xl px-6 flex flex-col gap-8">
        {/* Work Experience */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border bg-card/80 ring-1 ring-primary/12"
        >
          <div className="p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                  Experience
                </span>
                <h2 className="text-pretty text-2xl font-semibold leading-tight">
                  Where I&apos;ve worked and what I&apos;ve built.
                </h2>
              </div>
              <ul>
                {ExperienceData.map((item, index) => (
                  <motion.li
                    key={item.company}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className={index === 0 ? "" : "border-t border-border/40"}
                  >
                    <div className="py-6">
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div className="flex-1">
                          <p className="text-xl font-semibold text-foreground">
                            {item.role}
                          </p>
                          <p className="text-sm uppercase tracking-[0.25em] text-primary">
                            {item.company}
                          </p>
                        </div>
                        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground md:text-right">
                          {item.duration}
                        </p>
                      </div>
                      <p className="mt-4 leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <div className="mt-4">
                        <div className="flex flex-wrap gap-2">
                          {item.technologies.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-border/60 bg-secondary/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Education & Capabilities */}
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-border bg-card/80 ring-1 ring-border/40"
          >
            <div className="p-8">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                    Capabilities
                  </span>
                  <h2 className="text-pretty text-2xl font-semibold leading-tight">
                    What I bring to a team.
                  </h2>
                </div>
                <div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {capabilities.map((item) => (
                      <div
                        key={item}
                        className="rounded-2xl border border-border bg-secondary/20 p-4"
                      >
                        <p className="text-sm font-semibold text-foreground">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl border border-border bg-card/80 ring-1 ring-primary/12"
          >
            <div className="p-8">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                    Education
                  </span>
                  <h2 className="text-pretty text-2xl font-semibold leading-tight">
                    Academic foundation.
                  </h2>
                </div>
                <ul>
                  {EducationData.map((item, index) => (
                    <motion.li
                      key={item.degree}
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.5, delay: index * 0.08 }}
                      className={
                        index === 0 ? "" : "border-t border-border/40"
                      }
                    >
                      <div className="py-6">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                          <div className="flex-1">
                            <p className="text-xl font-semibold text-foreground">
                              {item.degree}
                            </p>
                            <p className="text-sm uppercase tracking-[0.25em] text-primary">
                              {item.institution}
                            </p>
                          </div>
                          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                            {item.period}
                          </p>
                        </div>
                        <p className="mt-4 leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                        <div className="mt-4">
                          <div className="flex flex-wrap gap-2">
                            {item.skills.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-border/60 bg-secondary/30 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                          Status: {item.status}
                        </p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
