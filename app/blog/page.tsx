"use client"

import { BlogPostCard } from "@/components/blog-post-card"
import { motion } from "framer-motion"

export default function BlogPage() {
  const blogPosts = [
    {
      title: "Understanding React Server Components",
      description: "A deep dive into the benefits and usage of React Server Components in Next.js.",
      imageUrl: "/placeholder.svg?height=225&width=400",
      date: "June 20, 2024",
      category: "Web Development",
      slug: "understanding-react-server-components",
    },
    {
      title: "Building Scalable APIs with Node.js and MongoDB",
      description: "Best practices for designing and implementing robust APIs.",
      imageUrl: "/placeholder.svg?height=225&width=400",
      date: "May 15, 2024",
      category: "Backend",
      slug: "scalable-apis-nodejs-mongodb",
    },
    {
      title: "Mastering Tailwind CSS for Rapid UI Development",
      description: "Tips and tricks to speed up your UI development with Tailwind CSS.",
      imageUrl: "/placeholder.svg?height=225&width=400",
      date: "April 10, 2024",
      category: "Frontend",
      slug: "mastering-tailwind-css",
    },
    {
      title: "The Future of Web Development: AI and Beyond",
      description: "Exploring how AI is shaping the landscape of modern web development.",
      imageUrl: "/placeholder.svg?height=225&width=400",
      date: "March 28, 2024",
      category: "Trends",
      slug: "future-of-web-development-ai",
    },
  ]

  return (
    <section className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Blog</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Thoughts, tutorials, and insights on web development and technology.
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
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-10"
      >
        {blogPosts.map((post, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <BlogPostCard {...post} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
