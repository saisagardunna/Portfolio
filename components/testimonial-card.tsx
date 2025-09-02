import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface TestimonialCardProps {
  quote: string
  author: string
  title: string
  avatarUrl?: string
}

export function TestimonialCard({ quote, author, title, avatarUrl }: TestimonialCardProps) {
  return (
    <Card className="flex flex-col h-full">
      <CardContent className="flex-1 pt-6">
        <blockquote className="text-lg font-semibold leading-snug lg:text-xl lg:leading-normal">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </CardContent>
      <CardHeader className="flex flex-row items-center gap-4 pt-0">
        <Avatar>
          <AvatarImage src={avatarUrl || "/placeholder.svg"} alt={author} />
          <AvatarFallback>
            {author
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div>
          <CardTitle className="text-base">{author}</CardTitle>
          <CardDescription className="text-sm">{title}</CardDescription>
        </div>
      </CardHeader>
    </Card>
  )
}
