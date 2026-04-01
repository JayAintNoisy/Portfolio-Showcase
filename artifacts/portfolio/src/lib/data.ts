export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  links: {
    github?: string;
    live?: string;
  };
  categories: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
}

export const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "TailwindCSS",
  "Git"
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce platform with real-time inventory management, payment processing, and an admin dashboard.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    links: {
      github: "https://github.com",
      live: "https://botchokoy.vercel.app/"
    },
    categories: ["web", "react", "fullstack"]
  },
  {
    id: "2",
    title: "AI Writing Assistant",
    description: "An AI-powered writing tool that helps users generate, edit, and summarize text using OpenAI's API.",
    techStack: ["React", "Node.js", "OpenAI API", "TailwindCSS"],
    links: {
      github: "https://github.com",
      live: "https://example.com"
    },
    categories: ["ai", "web", "react"]
  },
  {
    id: "3",
    title: "Real-time Chat App",
    description: "A real-time messaging application with private rooms, presence indicators, and read receipts.",
    techStack: ["React", "Socket.io", "Express", "MongoDB"],
    links: {
      github: "https://github.com",
    },
    categories: ["web", "react", "backend"]
  },
  {
    id: "4",
    title: "Developer Portfolio",
    description: "A customizable portfolio template for developers with dark mode and smooth animations.",
    techStack: ["React", "Framer Motion", "TailwindCSS"],
    links: {
      github: "https://github.com",
      live: "https://example.com"
    },
    categories: ["web", "react", "frontend"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Building Scalable React Applications",
    slug: "building-scalable-react-applications",
    excerpt: "Learn the best practices for structuring and scaling large React applications in production.",
    content: "When building large React applications, architecture is crucial. We must consider state management, folder structure, and code splitting... (Extended content goes here for the sake of the portfolio demonstration.)\n\nLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    date: "2024-03-15",
    category: "React"
  },
  {
    id: "2",
    title: "Mastering TypeScript Generics",
    slug: "mastering-typescript-generics",
    excerpt: "A deep dive into advanced TypeScript generics and how they can make your code more robust.",
    content: "TypeScript generics allow us to write reusable, type-safe components. In this post, we'll explore constraints, default types, and utility types... (Extended content goes here for the sake of the portfolio demonstration.)\n\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    date: "2024-02-28",
    category: "TypeScript"
  },
  {
    id: "3",
    title: "The Power of Server Components",
    slug: "the-power-of-server-components",
    excerpt: "Understanding Next.js App Router and how Server Components change the way we build web apps.",
    content: "Server Components represent a paradigm shift in React development. By rendering on the server, we reduce bundle size and improve performance... (Extended content goes here for the sake of the portfolio demonstration.)\n\nNemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    date: "2024-01-10",
    category: "Next.js"
  },
  {
    id: "4",
    title: "Designing Beautiful UIs with Tailwind",
    slug: "designing-beautiful-uis-tailwind",
    excerpt: "Tips and tricks for leveraging Tailwind CSS to create stunning, responsive user interfaces.",
    content: "Tailwind CSS provides a utility-first approach to styling. By mastering its design system and configuration, you can build custom interfaces rapidly... (Extended content goes here for the sake of the portfolio demonstration.)\n\nNeque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
    date: "2023-11-05",
    category: "Design"
  }
];
