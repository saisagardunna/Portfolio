
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MailIcon, PhoneIcon, LinkedinIcon, GithubIcon } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<{ success?: boolean; message?: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const iconVariants = {
    hover: { scale: 1.1, color: "#3B82F6" },
    tap: { scale: 0.95 },
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      console.log("Form submission result:", result);

      if (result.success) {
        setStatus({ success: true, message: "Message sent successfully!" });
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus({ success: false, message: result.message || "Failed to send message." });
        console.error("Submission error:", result.message);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus({ success: false, message: "An error occurred. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="container py-12 md:py-16 lg:px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8 max-w-2xl mx-auto"
      >
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl">Contact Me</h2>
          <p className="mt-2 text-muted-foreground text-sm md:text-base">
            Let’s connect! Send me a message or reach out via socials.
          </p>
        </div>
        <div className="space-y-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex justify-center gap-3"
          >
            <MailIcon className="h-5 w-5 text-primary" />
            <span className="text-sm">saisagardunna04@gmail.com</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex justify-center gap-3"
          >
            <PhoneIcon className="h-5 w-5 text-primary" />
            <span className="text-sm">+91 123-456-7890</span>
          </motion.div>
          <div className="flex justify-center gap-4">
            <motion.div variants={iconVariants} whileHover="hover" whileTap="tap">
              <Link href="https://linkedin.com/in/saisagardunna" target="_blank" rel="noopener noreferrer">
                <LinkedinIcon className="h-5 w-5 text-primary" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </motion.div>
            <motion.div variants={iconVariants} whileHover="hover" whileTap="tap">
              <Link href="https://github.com/saisagardunna" target="_blank" rel="noopener noreferrer">
                <GithubIcon className="h-5 w-5 text-primary" />
                <span className="sr-only">GitHub</span>
              </Link>
            </motion.div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" placeholder="Your Name" required />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="your@example.com" required />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" placeholder="Your message..." required className="min-h-[100px]" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <Button
              type="submit"
              className="w-full bg-black text-white hover:bg-gray-800"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </motion.div>
          {status && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={status.success ? "text-green-600 text-center" : "text-red-600 text-center"}
            >
              {status.message}
            </motion.p>
          )}
        </form>
      </motion.div>
    </section>
  );
}
