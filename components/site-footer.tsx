import Link from "next/link"
import { MailIcon, PhoneIcon, LinkedinIcon, GithubIcon } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t py-8 md:py-12 bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} [Your Name]. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">Built with Next.js</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-4 md:gap-6">
          <Link href="/projects" className="text-sm font-medium hover:text-primary">
            Projects
          </Link>
          <Link href="/profile" className="text-sm font-medium hover:text-primary">
            Profile
          </Link>
          <Link href="/blog" className="text-sm font-medium hover:text-primary">
            Blog
          </Link>
          <Link href="/testimonials" className="text-sm font-medium hover:text-primary">
            Testimonials
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary">
            Contact
          </Link>
        </nav>
        <div className="flex gap-4">
          <Link
            href="saisagardunna04@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <MailIcon className="h-5 w-5" />
            <span className="sr-only">Email</span>
          </Link>
          <Link
            href="91:+6301051163"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <PhoneIcon className="h-5 w-5" />
            <span className="sr-only">Phone</span>
          </Link>
          <Link
            href="https://www.linkedin.com/in/sai-sagar-aa104624b/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <LinkedinIcon className="h-5 w-5" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link
            href="https://github.com/saisagardunna"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <GithubIcon className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
        </div>
      </div>
    </footer>
  )
}
