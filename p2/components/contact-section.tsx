"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const channels = [
  { label: "Email", value: "thuraheinsyh@gmail.com" },
  { label: "GitHub", value: "@codes71" },
];

const availability = [
  { label: "Response time", value: "< 24 hours" },
  { label: "Status", value: "Open to Work" },
  { label: "Timezone", value: "IST (UTC+05:30)" },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-4">
      <div className="mx-auto w-full max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-border bg-card/80 ring-1 ring-primary/15"
        >
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div className="p-12">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
                    Contact
                  </span>
                  <h2 className="text-balance text-4xl font-semibold leading-tight">
                    Let&apos;s build something together.
                  </h2>
                  <p className="leading-relaxed text-muted-foreground">
                    I&apos;m looking for full-stack engineering roles where I can
                    ship real products. If you have an interesting problem,
                    let&apos;s talk.
                  </p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-4">
                    <Button
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                      asChild
                    >
                      <Link href="mailto:thuraheinsyh@gmail.com">
                        Send Email
                      </Link>
                    </Button>
                    <Link
                      href="https://github.com/codes71"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold uppercase tracking-[0.2em] text-primary transition hover:text-primary/80"
                    >
                      GitHub Profile →
                    </Link>
                  </div>
                </div>
                <div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {channels.map((channel) => (
                      <div
                        key={channel.label}
                        className="rounded-2xl border border-border/60 bg-secondary/25 p-4"
                      >
                        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                          {channel.label}
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {channel.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="p-10">
              <div className="flex h-full flex-col gap-6">
                <div className="rounded-2xl border border-border/60 bg-secondary/25 p-6">
                  <div className="flex flex-col gap-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                      Availability
                    </p>
                    {availability.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between rounded-xl border border-border/40 bg-card/80 px-4 py-3"
                      >
                        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-primary">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-border/60 bg-secondary/25 p-6">
                  <div className="flex flex-col gap-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                      What I&apos;m Looking For
                    </p>
                    <p className="leading-relaxed text-muted-foreground">
                      Full-stack engineering roles, AI product development,
                      or early-stage teams where I can own features end-to-end
                      and ship fast.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
