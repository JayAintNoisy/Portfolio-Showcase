import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { PROJECTS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";

export function ProjectCategory() {
  const params = useParams<{ "*": string }>();
  const rawCategory = params["*"] || "";
  const categoryParts = rawCategory.split("/").filter(Boolean);
  const category = categoryParts[categoryParts.length - 1] || "";

  const filtered = category
    ? PROJECTS.filter((p) => p.categories.includes(category))
    : PROJECTS;

  const ALL_CATEGORIES = Array.from(new Set(PROJECTS.flatMap((p) => p.categories)));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <Link href="/projects">
              <Button variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                All Projects
              </Button>
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
              Category:{" "}
              <span className="text-primary capitalize">{categoryParts.join(" / ")}</span>
            </h1>
            <p className="text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"} in this category
            </p>
          </motion.div>

          <div className="flex gap-2 mb-8 flex-wrap">
            <Link href="/projects">
              <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                All
              </Badge>
            </Link>
            {ALL_CATEGORIES.map((cat) => (
              <Link key={cat} href={`/projects/category/${cat}`}>
                <Badge
                  variant={cat === category ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors capitalize"
                  data-testid={`badge-category-${cat}`}
                >
                  {cat}
                </Badge>
              </Link>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No projects found in this category.</p>
              <Link href="/projects">
                <Button variant="outline" className="mt-4">View all projects</Button>
              </Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group border border-border rounded-2xl p-6 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col"
                  data-testid={`card-project-${project.id}`}
                >
                  <div className="flex-1">
                    <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs px-2 py-0.5">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.categories.map((cat) => (
                        <Link key={cat} href={`/projects/category/${cat}`}>
                          <Badge
                            variant={cat === category ? "default" : "outline"}
                            className="text-xs px-2 py-0.5 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                          >
                            #{cat}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    )}
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
