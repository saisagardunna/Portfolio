"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function AdminEditTestimonialsPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      quote: "Working with [Your Name] was an absolute pleasure. Their dedication and skill transformed our project.",
      author: "Jane Doe",
      title: "CEO, Tech Solutions",
      avatarUrl: "/placeholder.svg?height=50&width=50",
    },
    {
      id: 2,
      quote: "The attention to detail and innovative solutions provided by [Your Name] exceeded our expectations.",
      author: "John Smith",
      title: "Project Manager, Creative Agency",
      avatarUrl: "/placeholder.svg?height=50&width=50",
    },
  ])
  const [newTestimonial, setNewTestimonial] = useState({ quote: "", author: "", title: "", avatarUrl: "" })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTestimonial.quote && newTestimonial.author && newTestimonial.title) {
      setTestimonials([
        ...testimonials,
        {
          ...newTestimonial,
          id: testimonials.length + 1,
          avatarUrl: newTestimonial.avatarUrl || "/placeholder.svg?height=50&width=50",
        },
      ])
      setNewTestimonial({ quote: "", author: "", title: "", avatarUrl: "" })
    }
  }

  const handleDeleteTestimonial = (id: number) => {
    setTestimonials(testimonials.filter((testimonial) => testimonial.id !== id))
  }

  return (
    <div className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Edit Testimonials</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Add, edit, or remove client testimonials.
        </p>
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Add New Testimonial</CardTitle>
          <CardDescription>Fill in the details for a new testimonial.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddTestimonial} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="new-quote">Quote</Label>
              <Textarea
                id="new-quote"
                value={newTestimonial.quote}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                placeholder="e.g., 'Amazing work!'"
                required
                className="min-h-[80px]"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-author">Author Name</Label>
              <Input
                id="new-author"
                value={newTestimonial.author}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, author: e.target.value })}
                placeholder="e.g., Jane Doe"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-title">Author Title/Company</Label>
              <Input
                id="new-title"
                value={newTestimonial.title}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, title: e.target.value })}
                placeholder="e.g., CEO, Tech Solutions"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-avatarUrl">Avatar Image URL (optional)</Label>
              <Input
                id="new-avatarUrl"
                value={newTestimonial.avatarUrl}
                onChange={(e) => setNewTestimonial({ ...newTestimonial, avatarUrl: e.target.value })}
                placeholder="/placeholder.svg"
              />
            </div>
            <Button type="submit" className="bg-black text-white hover:bg-gray-800">
              Add Testimonial
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Existing Testimonials</CardTitle>
          <CardDescription>Manage your current testimonials.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {testimonials.length === 0 ? (
              <p className="text-muted-foreground">No testimonials added yet.</p>
            ) : (
              testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0"
                >
                  <div>
                    <h3 className="font-semibold">{testimonial.author}</h3>
                    <p className="text-sm text-muted-foreground italic">"{testimonial.quote.substring(0, 50)}..."</p>
                  </div>
                  <Button variant="destructive" onClick={() => handleDeleteTestimonial(testimonial.id)}>
                    Delete
                  </Button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
