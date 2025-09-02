"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect, useState, useActionState } from "react" // Import useActionState
import { getProfile, updateProfile } from "@/app/actions/profile" // Import Server Actions
import type { IProfile } from "@/models/Profile"

export default function AdminEditProfilePage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const [profileData, setProfileData] = useState<IProfile | null>(null)
  const [state, formAction] = useActionState(updateProfile, { success: false, message: "" })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin")
      return
    }

    const fetchInitialProfile = async () => {
      setLoading(true)
      const data = await getProfile()
      if (data) {
        setProfileData(data)
      }
      setLoading(false)
    }
    fetchInitialProfile()
  }, [isAuthenticated, router])

  // Update form state when action state changes (after successful save)
  useEffect(() => {
    if (state.success && state.profile) {
      setProfileData(state.profile)
      alert(state.message)
    } else if (state.success === false && state.message) {
      alert(state.message)
    }
  }, [state])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setProfileData((prev) => (prev ? { ...prev, [id]: value } : null))
  }

  if (!isAuthenticated || loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <p>Loading profile data...</p>
      </div>
    )
  }

  if (!profileData) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <p>Failed to load profile data.</p>
      </div>
    )
  }

  return (
    <div className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Edit Profile</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Update your personal information, bio, and skills.
        </p>
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Profile Details</CardTitle>
          <CardDescription>Modify the content displayed on your profile page.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Your Name</Label>
              <Input id="name" name="name" value={profileData.name} onChange={handleChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="profession">Your Profession</Label>
              <Input id="profession" name="profession" value={profileData.profession} onChange={handleChange} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="experienceYears">Years of Experience</Label>
              <Input
                id="experienceYears"
                name="experienceYears"
                value={profileData.experienceYears}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="specialization">Your Specialization</Label>
              <Input
                id="specialization"
                name="specialization"
                value={profileData.specialization}
                onChange={handleChange}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bio1">Bio Paragraph 1</Label>
              <Textarea
                id="bio1"
                name="bio1"
                value={profileData.bio1}
                onChange={handleChange}
                className="min-h-[100px]"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bio2">Bio Paragraph 2</Label>
              <Textarea
                id="bio2"
                name="bio2"
                value={profileData.bio2}
                onChange={handleChange}
                className="min-h-[100px]"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="skills">Skills (comma-separated)</Label>
              <Input
                id="skills"
                name="skills"
                value={profileData.skills}
                onChange={handleChange}
                placeholder="React, Next.js, MongoDB"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="profileImageUrl">Profile Image URL</Label>
              <Input
                id="profileImageUrl"
                name="profileImageUrl"
                value={profileData.profileImageUrl}
                onChange={handleChange}
                placeholder="/placeholder.svg"
              />
            </div>
            <Button type="submit" className="bg-black text-white hover:bg-gray-800">
              Save Profile
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
