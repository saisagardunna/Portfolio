import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface BlogPostCardProps {
  title: string
  description: string
  imageUrl: string
  date: string
  category: string
  slug: string
}

export function BlogPostCard({ title, description, imageUrl, date, category, slug }: BlogPostCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="block">
      <Card className="overflow-hidden transition-all hover:shadow-lg h-full flex flex-col">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={`Image for ${title}`}
          width={400}
          height={225}
          className="aspect-video w-full object-cover"
        />
        <CardHeader className="flex-1">
          <Badge variant="secondary" className="w-fit mb-2">
            {category}
          </Badge>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">{date}</CardContent>
      </Card>
    </Link>
  )
}
