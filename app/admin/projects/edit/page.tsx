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
import { getProjects, addProject, deleteProject } from "@/app/actions/projects" // Import Server Actions
import type { IProject } from "@/models/Project"

export default function AdminEditProjectsPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const [projects, setProjects] = useState<IProject[]>([])
  const [newProject, setNewProject] = useState({ title: "", description: "", imageUrl: "", link: "" })
  const [addState, addAction, isAdding] = useActionState(addProject, { success: false, message: "" })
  const [deleteState, deleteAction, isDeleting] = useActionState(
    async (prevState: any, id: string) => {
      const result = await deleteProject(id)
      return result
    },
    { success: false, message: "" },
  )
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin")
      return
    }

    const fetchInitialProjects = async () => {
      setLoading(true)
      const data = await getProjects()
      setProjects(data)
      setLoading(false)
    }
    fetchInitialProjects()
  }, [isAuthenticated, router, addState.success, deleteState.success]) // Re-fetch on add/delete success

  useEffect(() => {
    if (addState.success) {
      alert(addState.message)
      setNewProject({ title: "", description: "", imageUrl: "", link: "" }) // Clear form
    } else if (addState.success === false && addState.message) {
      alert(addState.message)
    }
  }, [addState])

  useEffect(() => {
    if (deleteState.success) {
      alert(deleteState.message)
    } else if (deleteState.success === false && deleteState.message) {
      alert(deleteState.message)
    }
  }, [deleteState])

  const handleNewProjectChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setNewProject((prev) => ({ ...prev, [id]: value }))
  }

  if (!isAuthenticated || loading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <p>Loading projects data...</p>
      </div>
    )
  }

  return (
    <div className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Edit Projects</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Add, edit, or remove projects from your portfolio.
        </p>
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Add New Project</CardTitle>
          <CardDescription>Fill in the details for a new project.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={addAction} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Project Title</Label>
              <Input
                id="title"
                name="title"
                value={newProject.title}
                onChange={handleNewProjectChange}
                placeholder="e.g., E-commerce Platform"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                value={newProject.description}
                onChange={handleNewProjectChange}
                placeholder="A brief description of the project."
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="imageUrl">Image URL (optional)</Label>
              <Input
                id="imageUrl"
                name="imageUrl"
                value={newProject.imageUrl}
                onChange={handleNewProjectChange}
                placeholder="/placeholder.svg"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="link">Project Link (optional)</Label>
              <Input
                id="link"
                name="link"
                value={newProject.link}
                onChange={handleNewProjectChange}
                placeholder="https://yourproject.com"
              />
            </div>
            <Button type="submit" className="bg-black text-white hover:bg-gray-800" disabled={isAdding}>
              {isAdding ? "Adding..." : "Add Project"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Existing Projects</CardTitle>
          <CardDescription>Manage your current projects.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.length === 0 ? (
              <p className="text-muted-foreground">No projects added yet.</p>
            ) : (
              projects.map((project) => (
                <div
                  key={project._id as string} // Use _id from MongoDB
                  className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0"
                >
                  <div>
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </div>
                  <Button
                    variant="destructive"
                    onClick={() => deleteAction(project._id as string)} // Pass _id to delete action
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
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
