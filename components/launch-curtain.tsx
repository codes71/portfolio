"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function LaunchCurtain() {
  const [isActive, setIsActive] = useState(true)

  useEffect(() => {
    // Total animation time is roughly 1.2s (curtain slide) + 0.4s (fade out) = 1.6s
    // We can set the timeout a bit after the slide finishes to allow the fade to start.
    const timeout = window.setTimeout(() => setIsActive(false), 1600) // Adjusted timeout
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          key="launch-curtain"
          initial={{ opacity: 1 }}
          // We'll keep opacity at 1 during the slide, then fade out the whole container.
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }} // Fades the entire overlay out
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }} // Start fading AFTER curtains slide
          // Initial full screen color is black, revealed by white curtains,
          // then this whole black layer fades out to reveal the page.
          className="fixed inset-0 z-[60] bg-black"
        >
          {/* First white curtain - covers the left half, slides off to the right */}
          <motion.div
            className="absolute top-0 left-0 h-full w-1/2 bg-black" // White curtain
            initial={{ x: "0%" }} // Starts fully covering its half
            animate={{ x: "100%" }} // Slides 100% of its width to the right
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.1 }} // Slightly delayed start
          />
          {/* Second white curtain - covers the right half, slides off to the right */}
          <motion.div
            className="absolute top-0 left-0 h-full w-1/2 bg-white" // White curtain, positioned at left-1/2
            initial={{ x: "0%" }} // Starts fully covering its half
            animate={{ x: "100%" }} // Slides 100% of its width to the right
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.1}} // Second curtain starts a bit later
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}