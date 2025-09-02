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

export default function AdminEditBlogPage() {
  const { isAuthenticated } = useAuth()
  const router = useRouter()

  const [blogPosts, setBlogPosts] = useState([
    {
      id: 1,
      title: "Understanding React Server Components",
      description: "A deep dive into the benefits and usage of React Server Components in Next.js.",
      imageUrl: "/placeholder.svg?height=225&width=400",
      date: "June 20, 2024",
      category: "Web Development",
      slug: "understanding-react-server-components",
      content: "Full content of the blog post...",
    },
    {
      id: 2,
      title: "Building Scalable APIs with Node.js and MongoDB",
      description: "Best practices for designing and implementing robust APIs.",
      imageUrl: "/placeholder.svg?height=225&width=400",
      date: "May 15, 2024",
      category: "Backend",
      slug: "scalable-apis-nodejs-mongodb",
      content: "Full content of the blog post...",
    },
  ])
  const [newPost, setNewPost] = useState({
    title: "",
    description: "",
    imageUrl: "",
    date: "",
    category: "",
    slug: "",
    content: "",
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/admin")
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault()
    if (newPost.title && newPost.description && newPost.content && newPost.slug) {
      setBlogPosts([
        ...blogPosts,
        {
          ...newPost,
          id: blogPosts.length + 1,
          imageUrl: newPost.imageUrl || "/placeholder.svg?height=225&width=400",
          date:
            newPost.date || new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
          category: newPost.category || "General",
        },
      ])
      setNewPost({ title: "", description: "", imageUrl: "", date: "", category: "", slug: "", content: "" })
    }
  }

  const handleDeletePost = (id: number) => {
    setBlogPosts(blogPosts.filter((post) => post.id !== id))
  }

  return (
    <div className="container py-12 md:py-24 lg:py-32">
      <div className="space-y-6 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Edit Blog Posts</h2>
        <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Add, edit, or remove articles from your blog.
        </p>
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Add New Blog Post</CardTitle>
          <CardDescription>Fill in the details for a new blog article.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddPost} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="new-post-title">Post Title</Label>
              <Input
                id="new-post-title"
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                placeholder="e.g., My Latest Project"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-post-slug">Slug (URL path)</Label>
              <Input
                id="new-post-slug"
                value={newPost.slug}
                onChange={(e) => setNewPost({ ...newPost, slug: e.target.value.toLowerCase().replace(/\s+/g, "-") })}
                placeholder="e.g., my-latest-project"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-post-description">Short Description</Label>
              <Textarea
                id="new-post-description"
                value={newPost.description}
                onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
                placeholder="A brief summary of the post."
                required
                className="min-h-[60px]"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-post-content">Full Content (HTML or Markdown)</Label>
              <Textarea
                id="new-post-content"
                value={newPost.content}
                onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                placeholder="Write your blog post content here..."
                required
                className="min-h-[200px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="new-post-imageUrl">Image URL (optional)</Label>
                <Input
                  id="new-post-imageUrl"
                  value={newPost.imageUrl}
                  onChange={(e) => setNewPost({ ...newPost, imageUrl: e.target.value })}
                  placeholder="/placeholder.svg"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="new-post-date">Date (optional, defaults to today)</Label>
                <Input
                  id="new-post-date"
                  type="date"
                  value={newPost.date}
                  onChange={(e) => setNewPost({ ...newPost, date: e.target.value })}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="new-post-category">Category (optional)</Label>
              <Input
                id="new-post-category"
                value={newPost.category}
                onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                placeholder="e.g., Web Development"
              />
            </div>
            <Button type="submit" className="bg-black text-white hover:bg-gray-800">
              Add Blog Post
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>Existing Blog Posts</CardTitle>
          <CardDescription>Manage your current blog articles.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {blogPosts.length === 0 ? (
              <p className="text-muted-foreground">No blog posts added yet.</p>
            ) : (
              blogPosts.map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0"
                >
                  <div>
                    <h3 className="font-semibold">{post.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {post.date} - {post.category}
                    </p>
                  </div>
                  <Button variant="destructive" onClick={() => handleDeletePost(post.id)}>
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
