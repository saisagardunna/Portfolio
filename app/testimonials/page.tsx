"use client"

import { TestimonialCard } from "@/components/testimonial-card"
import { motion } from "framer-motion"

export default function TestimonialsPage() {
  const testimonials = [
    {
      quote: "Working with [Your Name] was an absolute pleasure. Their dedication and skill transformed our project.",
      author: "Jane Doe",
      title: "CEO, Tech Solutions",
      avatarUrl: "/placeholder.svg?height=50&width=50",
    },
    {
      quote: "The attention to detail and innovative solutions provided by [Your Name] exceeded our expectations.",
      author: "John Smith",
      title: "Project Manager, Creative Agency",
      avatarUrl: "/placeholder.svg?height=50&width=50",
    },
    {
      quote:
        "Highly recommend! [Your Name] delivered exceptional quality and was a fantastic communicator throughout the process.",
      author: "Alice Johnson",
      title: "Founder, Startup X",
      avatarUrl: "/placeholder.svg?height=50&width=50",
    },
    {
      quote:
        "Their ability to understand complex requirements and translate them into elegant code is truly impressive.",
      author: "Bob Williams",
      title: "Lead Developer, Global Corp",
      avatarUrl: "/placeholder.svg?height=50&width=50",
    },
  ]

  return (
    <section className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">What Clients Say</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Hear from those I&apos;ve worked with.
        </p>
      </div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10"
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <TestimonialCard {...testimonial} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
