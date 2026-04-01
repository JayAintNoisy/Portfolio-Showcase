import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { BLOG_POSTS } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, ArrowRight } from "lucide-react";

export function BlogDate() {
  const params = useParams<{ year?: string; month?: string }>();
  const { year, month } = params;

  const filtered = BLOG_POSTS.filter((post) => {
    if (!year) return true;
    const postYear = post.date.slice(0, 4);
    if (year && postYear !== year) return false;
    if (month) {
      const postMonth = post.date.slice(5, 7);
      if (postMonth !== month) return false;
    }
    return true;
  });

  const filterLabel = year
    ? month
      ? `${new Date(`${year}-${month}-01`).toLocaleDateString("en-US", { month: "long", year: "numeric" })}`
      : year
    : "All dates";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <Link href="/blog">
              <Button variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground hover:text-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Blog
              </Button>
            </Link>
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="h-5 w-5 text-primary" />
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
                Posts from <span className="text-primary">{filterLabel}</span>
              </h1>
            </div>
            <p className="text-muted-foreground ml-8">
              {filtered.length} {filtered.length === 1 ? "post" : "posts"} found
            </p>
          </motion.div>

          {year && (
            <div className="flex gap-2 mb-8 flex-wrap">
              <Link href="/blog/date">
                <Badge variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                  All
                </Badge>
              </Link>
              {Array.from(new Set(BLOG_POSTS.map(p => p.date.slice(0, 4)))).map(y => (
                <Link key={y} href={`/blog/date/${y}`}>
                  <Badge
                    variant={y === year && !month ? "default" : "outline"}
                    className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {y}
                  </Badge>
                </Link>
              ))}
            </div>
          )}

          <div className="space-y-6">
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No posts found for this date range.</p>
                <Link href="/blog">
                  <Button variant="outline" className="mt-4">Browse all posts</Button>
                </Link>
              </div>
            ) : (
              filtered.map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 bg-card"
                >
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                    <span>·</span>
                    <Badge variant="secondary" className="text-xs">{post.category}</Badge>
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                  </Link>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline group"
                  >
                    Read more
                    <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.article>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
