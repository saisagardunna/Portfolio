"use client"
import { motion } from 'framer-motion';

import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { AuroraBackground } from "@/components/ui/aurora-background"

// Typing animation variants for each character
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Delay between each character
    },
  },
}

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function HomePage() {
  const name = "D.SAI SAGAR" // Your name to be typed out

  return (
    <AuroraBackground>
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
            className="flex flex-col justify-center space-y-4"
          >
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-slate-950 dark:text-white">
                <motion.span variants={containerVariants} initial="hidden" animate="visible" className="inline-block">
                  Hi, I'm{" "}
                  {name.split("").map((char, index) => (
                    <motion.span key={index} variants={letterVariants} className="inline-block">
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.span>
              </h1>
              <p className="max-w-[600px] text-slate-600 dark:text-slate-300 md:text-xl">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.7 }}
                >
                  A passionate developer building modern and responsive web applications and data analytics dashboards.
                  Explore my projects and learn more about my skills.
                </motion.span>
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.9 }}
              className="flex flex-col gap-2 min-[400px]:flex-row"
            >
              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.2)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
                <Link
                  href="/projects"
                  className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    "bg-slate-950 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 h-10 px-4 py-2",
                  )}
                >
                  View Projects
                </Link>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.1)" }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1], delay: 0.7 }}
              >
                <Link
                  href="/contact"
                  className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    "border border-slate-300 bg-white/80 backdrop-blur-sm hover:bg-white text-slate-950 dark:border-slate-600 dark:bg-slate-800/80 dark:hover:bg-slate-800 dark:text-white h-10 px-4 py-2",
                  )}
                >
                  Contact Me
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
            className="flex items-center justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl blur-xl"></div>
              <Image
                src="//image1.jpg"
                width="400"
                height="400"
                alt="D.SAI SAGAR - Professional Portrait"
                className="relative mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last border border-white/20 backdrop-blur-sm"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </AuroraBackground>
  )
}
