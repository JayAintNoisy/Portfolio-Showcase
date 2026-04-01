import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { PROJECTS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Filter } from "lucide-react";

const ALL_CATEGORIES = Array.from(new Set(PROJECTS.flatMap((p) => p.categories)));

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = selectedCategory
    ? PROJECTS.filter((p) => p.categories.includes(selectedCategory))
    : PROJECTS;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Projects</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A collection of projects I've built — from full-stack web apps to creative experiments.
            </p>
          </motion.div>

          <div className="flex items-center gap-2 mb-8 flex-wrap justify-center">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Button
              variant={!selectedCategory ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(null)}
              data-testid="btn-filter-all"
            >
              All
            </Button>
            {ALL_CATEGORIES.map((cat) => (
              <Link key={cat} href={`/projects/category/${cat}`}>
                <Button
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                  data-testid={`btn-filter-${cat}`}
                >
                  {cat}
                </Button>
              </Link>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group relative border border-border rounded-2xl p-6 bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col"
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
                        <Badge variant="outline" className="text-xs px-2 py-0.5 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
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
                      data-testid={`link-github-${project.id}`}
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
                      data-testid={`link-live-${project.id}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
