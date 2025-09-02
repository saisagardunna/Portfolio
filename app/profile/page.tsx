// Removed "use client"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getProfile } from "@/app/actions/profile"

export default async function ProfilePage() {
  const profileData = await getProfile()

  if (!profileData) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <p>Error: Profile data not found.</p>
      </div>
    )
  }

  const skillsArray = profileData.skills ? profileData.skills.split(",").map((s) => s.trim()) : []

  return (
    <section className="container py-12 md:py-24 lg:py-32">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col items-center justify-center space-y-6 text-center lg:items-start lg:text-left">
          <div>
            <Image
              src={profileData.profileImageUrl || "/placeholder.svg?height=200&width=200"}
              width="200"
              height="200"
              alt="Profile Picture"
              className="rounded-full object-cover shadow-lg"
            />
          </div>
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">About Me</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {profileData.bio1
                .replace("[Your Name]", profileData.name)
                .replace("[Your Profession]", profileData.profession)
                .replace("X", profileData.experienceYears)
                .replace("[Your Specialization]", profileData.specialization)}
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {profileData.bio2}
            </p>
          </div>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skillsArray.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold">Senior Web Developer - [Company Name]</h3>
                <p className="text-sm text-muted-foreground">Jan 2022 - Present</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground">
                  <li>Developed and maintained full-stack web applications.</li>
                  <li>Led a team of junior developers.</li>
                  <li>Implemented new features and optimized existing codebase.</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold">Junior Developer - [Previous Company]</h3>
                <p className="text-sm text-muted-foreground">July 2019 - Dec 2021</p>
                <ul className="list-disc list-inside text-sm text-muted-foreground">
                  <li>Assisted in front-end development for various projects.</li>
                  <li>Collaborated with designers to implement UI/UX.</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
