"use server"

import dbConnect from "@/lib/mongodb"
import Profile, { type IProfile } from "@/models/Profile"
import { revalidatePath } from "next/cache"

export async function getProfile(): Promise<IProfile | null> {
  await dbConnect()
  try {
    let profile = await Profile.findOne({})
    if (!profile) {
      // Create a default profile if none exists
      profile = await Profile.create({
        name: "[Your Name]",
        profession: "[Your Profession]",
        experienceYears: "X",
        specialization: "[Your Specialization]",
        bio1: "Hello! I'm [Your Name], a [Your Profession] with X years of experience in building scalable and user-friendly web applications. I specialize in [Your Specialization] and love bringing ideas to life through code.",
        bio2: "My journey in web development started with a passion for creating intuitive user experiences. I'm always eager to learn new technologies and improve my craft.",
        skills: "React, Next.js, TypeScript, Tailwind CSS, Node.js, MongoDB, Git, Framer Motion",
        profileImageUrl: "/placeholder.svg?height=200&width=200",
      })
    }
    return JSON.parse(JSON.stringify(profile)) as IProfile // Serialize for Next.js
  } catch (error) {
    console.error("Error fetching profile:", error)
    return null
  }
}

export async function updateProfile(
  prevState: any,
  formData: FormData,
): Promise<{ success: boolean; message: string; profile?: IProfile }> {
  await dbConnect()
  try {
    const name = formData.get("name") as string
    const profession = formData.get("profession") as string
    const experienceYears = formData.get("experienceYears") as string
    const specialization = formData.get("specialization") as string
    const bio1 = formData.get("bio1") as string
    const bio2 = formData.get("bio2") as string
    const skills = formData.get("skills") as string
    const profileImageUrl = formData.get("profileImageUrl") as string

    const updatedProfileData: IProfile = {
      name,
      profession,
      experienceYears,
      specialization,
      bio1,
      bio2,
      skills,
      profileImageUrl,
    }

    const profile = await Profile.findOneAndUpdate({}, updatedProfileData, {
      new: true,
      upsert: true, // Create if no document matches
    })

    revalidatePath("/profile") // Revalidate the public profile page
    revalidatePath("/admin/profile/edit") // Revalidate the admin edit page

    return { success: true, message: "Profile updated successfully!", profile: JSON.parse(JSON.stringify(profile)) }
  } catch (error) {
    console.error("Error updating profile:", error)
    return { success: false, message: "Failed to update profile." }
  }
}
