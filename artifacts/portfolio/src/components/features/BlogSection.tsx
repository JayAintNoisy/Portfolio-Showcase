import { motion } from "framer-motion";
import { Link } from "wouter";
import { BLOG_POSTS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { format } from "date-fns";

export function BlogSection({ limit }: { limit?: number }) {
  const displayPosts = limit ? BLOG_POSTS.slice(0, limit) : BLOG_POSTS;

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Latest Writing</h2>
            <p className="text-muted-foreground max-w-2xl text-lg">
              Thoughts on software engineering, design, and continuous learning.
            </p>
          </motion.div>
          
          {limit && (
            <Link href="/blog">
              <Button variant="ghost" className="group">
                Read All Posts
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="group h-full p-6 rounded-3xl border border-border bg-card hover:border-primary/50 transition-all duration-300 flex flex-col cursor-pointer">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {format(new Date(post.date), "MMM d, yyyy")}
                    </span>
                    <span className="text-primary font-medium">{post.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground flex-1">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
