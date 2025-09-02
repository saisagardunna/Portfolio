"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function AdminEditContactPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const [contactData, setContactData] = useState({
    email: "your.email@example.com",
    phone: "+1 (123) 456-7890",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourprofile",
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setContactData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send this data to your backend (MongoDB)
    console.log("Saving contact data:", contactData)
    alert("Contact data saved! (Frontend simulation)")
  }

  return (
    <div className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Edit Contact Information</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Update your contact details and social media links.
        </p>
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Contact Details</CardTitle>
          <CardDescription>Modify the information displayed on your contact page.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                value={contactData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={contactData.phone}
                onChange={handleChange}
                placeholder="+1 (123) 456-7890"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="linkedin">LinkedIn Profile URL</Label>
              <Input
                id="linkedin"
                type="url"
                value={contactData.linkedin}
                onChange={handleChange}
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="github">GitHub Profile URL</Label>
              <Input
                id="github"
                type="url"
                value={contactData.github}
                onChange={handleChange}
                placeholder="https://github.com/yourprofile"
              />
            </div>
            <Button type="submit" className="bg-black text-white hover:bg-gray-800">
              Save Contact Info
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
