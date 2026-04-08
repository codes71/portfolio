"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { ProjectsData } from "@/lib/data/data";

/* present projects as modular mission tiles */
export default function ProjectsSection() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section id="projects" className="py-4">
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-border bg-card/80 ring-1 ring-border/40"
        >
          <div className="p-10">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-4">
                <h2 className="text-pretty text-3xl font-semibold leading-tight">
                  Projects
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  Full-stack applications, AI infrastructure, and developer
                  tools — built, shipped, and maintained.
                </p>
              </div>
              <div>
                <div className="grid gap-6 md:grid-cols-3">
                  {ProjectsData.slice(0, isExpanded ? ProjectsData.length : 3).map((project, index) => (
                    <motion.article
                      key={project.name}
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.55, delay: index * 0.08 }}
                      className="rounded-2xl border border-border/60 bg-secondary/25 ring-1 ring-border/30"
                    >
                      <div className="p-6">
                        <div className="flex flex-col gap-4">
                          <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-primary">
                              {project.subtitle}
                            </p>
                            <h3 className="text-xl font-semibold text-foreground">
                              {project.name}
                            </h3>
                          </div>
                          <p className="leading-relaxed text-muted-foreground">
                            {project.description}
                          </p>
                          <div>
                            <div className="flex flex-wrap gap-3">
                              {project.outcomes.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full border border-border/60 bg-card/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                            {project.stack}
                          </div>
                          {project.isLive && project.link ? (
                            <Link
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm font-semibold uppercase tracking-[0.2em] text-primary transition hover:text-primary/80"
                            >
                              View Project →
                            </Link>
                          ) : (
                            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                              Coming Soon
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {!isExpanded && (
            <button
              onClick={() => setIsExpanded(true)}
              className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-card border border-border rounded-full px-6 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary transition hover:text-primary/80 shadow-lg z-10 flex items-center gap-1"
            >
              View More
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
