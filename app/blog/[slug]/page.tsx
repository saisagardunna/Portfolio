import { notFound } from "next/navigation"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

// This is a placeholder for fetching a single blog post by slug
// In a real application, you would fetch this from your MongoDB backend
async function getBlogPostBySlug(slug: string) {
  const allPosts = [
    {
      title: "Understanding React Server Components",
      description: "A deep dive into the benefits and usage of React Server Components in Next.js.",
      imageUrl: "/placeholder.svg?height=600&width=1000",
      date: "June 20, 2024",
      category: "Web Development",
      slug: "understanding-react-server-components",
      content: `
        <p>React Server Components (RSCs) are a new paradigm in React that allow developers to build applications that leverage both server and client environments more effectively. Unlike traditional server-side rendering (SSR) which renders the entire page on the server and then hydrates it on the client, RSCs allow you to render individual components on the server and stream them to the client.</p>
        <p>This approach offers several benefits:</p>
        <ul>
          <li><strong>Improved Performance:</strong> By rendering components on the server, you can reduce the amount of JavaScript shipped to the client, leading to faster initial page loads and better performance, especially on slower networks or devices.</li>
          <li><strong>Reduced Bundle Size:</strong> Server Components don't contribute to the client-side JavaScript bundle, as their code never leaves the server. This means you can use large libraries on the server without impacting client performance.</li>
          <li><strong>Direct Database Access:</strong> Server Components can directly access backend resources like databases or file systems without needing an API layer, simplifying data fetching.</li>
          <li><strong>Enhanced Security:</strong> Sensitive data and logic can remain on the server, reducing the risk of exposure.</li>
        </ul>
        <h3>How they work</h3>
        <p>RSCs are rendered on the server and their output (a special React-specific format) is streamed to the client. The client-side React runtime then uses this output to construct the UI. Client Components, on the other hand, are rendered on the client and are interactive. You can pass data from Server Components to Client Components as props.</p>
        <p>It's important to note that there is no special directive like <code>"use server"</code> for Server Components themselves. The <code>"use server"</code> directive is used for <a href="https://react.dev/reference/rsc/server-actions" target="_blank" rel="noopener noreferrer">Server Actions</a>, which are functions that run on the server and can be called from Client Components [^1].</p>
        <h3>Considerations</h3>
        <p>While RSCs offer many advantages, there are considerations:</p>
        <ul>
          <li><strong>Hydration Errors:</strong> Mismatches between server-rendered HTML and client-rendered content can cause hydration errors. React 19 includes improved error reporting for these issues, providing a diff of the mismatch [^1].</li>
          <li><strong>Client-Side Interactivity:</strong> If a component needs client-side interactivity (e.g., event handlers, state), it must be a Client Component.</li>
        </ul>
        <p>Overall, React Server Components represent a powerful evolution in React's architecture, enabling more performant and efficient web applications.</p>
      `,
    },
    {
      title: "Building Scalable APIs with Node.js and MongoDB",
      description: "Best practices for designing and implementing robust APIs.",
      imageUrl: "/placeholder.svg?height=600&width=1000",
      date: "May 15, 2024",
      category: "Backend",
      slug: "scalable-apis-nodejs-mongodb",
      content: `
        <p>Building scalable APIs is crucial for any growing application. Node.js, with its non-blocking I/O model, and MongoDB, a flexible NoSQL database, form a powerful combination for this purpose.</p>
        <h3>Key Principles for Scalability:</h3>
        <ol>
          <li><strong>Statelessness:</strong> Design your API endpoints to be stateless. This means each request from a client to the server contains all the information needed to understand the request. This makes it easier to scale horizontally by adding more server instances.</li>
          <li><strong>Asynchronous Operations:</strong> Node.js excels at handling concurrent connections due to its event-driven, non-blocking nature. Ensure your database queries and external API calls are asynchronous to prevent blocking the event loop.</li>
          <li><strong>Database Indexing:</strong> For MongoDB, proper indexing is paramount for query performance. Identify frequently queried fields and create appropriate indexes.</li>
          <li><strong>Connection Pooling:</strong> Manage database connections efficiently using connection pooling to reduce overhead.</li>
          <li><strong>Error Handling and Logging:</strong> Implement robust error handling and comprehensive logging to quickly identify and debug issues in a production environment.</li>
        </ol>
        <h3>MongoDB Specific Tips:</h3>
        <ul>
          <li><strong>Schema Design:</strong> While MongoDB is schema-less, a well-thought-out schema design (embedding vs. referencing) is vital for performance and data integrity.</li>
          <li><strong>Aggregation Pipeline:</strong> Utilize MongoDB's powerful aggregation framework for complex data transformations and analytics on the server side.</li>
          <li><strong>Sharding:</strong> For very large datasets, consider sharding your MongoDB cluster to distribute data across multiple machines.</li>
        </ul>
        <p>By following these practices, you can build Node.js APIs backed by MongoDB that are not only performant but also capable of scaling to meet increasing demand.</p>
      `,
    },
    {
      title: "Mastering Tailwind CSS for Rapid UI Development",
      description: "Tips and tricks to speed up your UI development with Tailwind CSS.",
      imageUrl: "/placeholder.svg?height=600&width=1000",
      date: "April 10, 2024",
      category: "Frontend",
      slug: "mastering-tailwind-css",
      content: `
        <p>Tailwind CSS has revolutionized the way many developers approach styling web applications. Its utility-first approach allows for incredibly rapid UI development without ever leaving your HTML.</p>
        <h3>Why Tailwind CSS?</h3>
        <ul>
          <li><strong>Speed:</strong> No more writing custom CSS or naming classes. Just apply utility classes directly in your markup.</li>
          <li><strong>Consistency:</strong> Built-in design system ensures consistent spacing, typography, and color usage across your application.</li>
          <li><strong>Maintainability:</strong> Changes are localized to the component, reducing the risk of unintended side effects.</li>
          <li><strong>Customizability:</strong> Easily extend and customize Tailwind's configuration to match your brand's design system.</li>
        </ul>
        <h3>Tips for Mastering Tailwind:</h3>
        <ol>
          <li><strong>Learn the Basics:</strong> Understand the core utility classes for layout, typography, colors, spacing, and responsiveness.</li>
          <li><strong>Use VS Code Extensions:</strong> The official Tailwind CSS IntelliSense extension provides autocompletion, linting, and hover information.</li>
          <li><strong>Responsive Design First:</strong> Tailwind's mobile-first breakpoints make it intuitive to build responsive designs. Start with mobile styles and add larger breakpoints as needed.</li>
          <li><strong>Extract Components:</strong> For repeated patterns, extract them into reusable React components (or similar for other frameworks) rather than repeating long strings of utility classes.</li>
          <li><strong>Use @apply Sparingly:</strong> While <code>@apply</code> can be useful for abstracting common patterns, overusing it can negate some of Tailwind's benefits. Prefer direct utility classes when possible.</li>
          <li><strong>JIT Mode:</strong> Ensure you're using Tailwind CSS JIT (Just-In-Time) mode for the fastest compilation times and smallest file sizes.</li>
        </ol>
        <p>Tailwind CSS empowers developers to build beautiful, responsive UIs with unprecedented speed and efficiency. Embrace its philosophy, and you'll find your development workflow significantly streamlined.</p>
      `,
    },
    {
      title: "The Future of Web Development: AI and Beyond",
      description: "Exploring how AI is shaping the landscape of modern web development.",
      imageUrl: "/placeholder.svg?height=600&width=1000",
      date: "March 28, 2024",
      category: "Trends",
      slug: "future-of-web-development-ai",
      content: `
        <p>The web development landscape is constantly evolving, and one of the most significant forces shaping its future is Artificial Intelligence (AI). AI is not just a buzzword; it's becoming an integral part of how we build, deploy, and interact with web applications.</p>
        <h3>AI in Web Development Today:</h3>
        <ul>
          <li><strong>Code Generation & Autocompletion:</strong> Tools like GitHub Copilot and other AI-powered IDE extensions are assisting developers by generating code snippets, suggesting completions, and even writing entire functions based on comments or context.</li>
          <li><strong>Automated Testing:</strong> AI can analyze code and user behavior to generate test cases, identify edge cases, and even fix bugs automatically.</li>
          <li><strong>UI/UX Design:</strong> AI is being used to generate design mockups, optimize user flows, and personalize user experiences based on data.</li>
          <li><strong>Content Generation:</strong> AI models can generate text, images, and even video content, which can be used to populate websites dynamically.</li>
          <li><strong>Performance Optimization:</strong> AI can analyze website performance data to identify bottlenecks and suggest optimizations for faster loading times and smoother user interactions.</li>
        </ul>
        <h3>Beyond AI: Other Trends</h3>
        <ul>
          <li><strong>WebAssembly (Wasm):</strong> Enabling near-native performance for web applications, opening doors for complex computations and game development in the browser.</li>
          <li><strong>Edge Computing:</strong> Moving computation and data storage closer to the users, reducing latency and improving responsiveness.</li>
          <li><strong>Serverless Architectures:</strong> Further abstracting server management, allowing developers to focus solely on writing code.</li>
          <li><strong>Progressive Web Apps (PWAs):</strong> Bridging the gap between web and native applications, offering offline capabilities, push notifications, and installability.</li>
        </ul>
        <p>The future of web development is exciting, with AI and other emerging technologies promising to make development more efficient, applications more powerful, and user experiences more personalized and immersive. Staying updated with these trends will be key for any modern web developer.</p>
      `,
    },
  ]
  const post = allPosts.find((p) => p.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <section className="container py-12 md:py-24 lg:py-32">
      <article className="mx-auto max-w-3xl space-y-8">
        <div className="space-y-4 text-center">
          <Badge variant="secondary">{post.category}</Badge>
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">{post.title}</h1>
          <p className="text-muted-foreground">{post.date}</p>
        </div>
        <Image
          src={post.imageUrl || "/placeholder.svg"}
          alt={post.title}
          width={1000}
          height={600}
          className="aspect-video w-full rounded-lg object-cover"
        />
        <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </section>
  )
}

export default async function Page({ params }: { params: { slug: string } }) {
  return await getBlogPostBySlug(params.slug)
}
