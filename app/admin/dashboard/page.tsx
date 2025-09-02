"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"

export default function AdminDashboardPage() {
  const { isAuthenticated, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null // Or a loading spinner
  }

  return (
    <div className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Admin Dashboard</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Manage your portfolio content here.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-10">
        <Card>
          <CardHeader>
            <CardTitle>Projects</CardTitle>
            <CardDescription>Edit or add new projects to your portfolio.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/projects/edit">
              <Button className="w-full bg-black text-white hover:bg-gray-800">Edit Projects</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your personal profile information.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/profile/edit">
              <Button className="w-full bg-black text-white hover:bg-gray-800">Edit Profile</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Contact</CardTitle>
            <CardDescription>Manage your contact details and social links.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/contact/edit">
              <Button className="w-full bg-black text-white hover:bg-gray-800">Edit Contact</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Blog Posts</CardTitle>
            <CardDescription>Create and manage your blog articles.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/blog/edit">
              <Button className="w-full bg-black text-white hover:bg-gray-800">Edit Blog</Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Testimonials</CardTitle>
            <CardDescription>Add and manage client testimonials.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/admin/testimonials/edit">
              <Button className="w-full bg-black text-white hover:bg-gray-800">Edit Testimonials</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
      <div className="mt-10 text-center">
        <Button onClick={logout} variant="outline" className="bg-white text-black hover:bg-gray-100">
          Logout
        </Button>
      </div>
    </div>
  )
}
