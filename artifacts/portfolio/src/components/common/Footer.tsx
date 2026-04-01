import { Github, Linkedin, Twitter, Mail, ArrowUp } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-border/40 bg-card/30">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-1">
              <span className="text-lg font-black tracking-tight">Jaymar</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary mb-0.5" />
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-xs">
              Full Stack Developer & CS Student — building digital things that matter. 
            </p>
          </div>

          {/* Quick links */}
          <div className="flex gap-6 text-sm text-muted-foreground">
            {[
              { name: "About", path: "/about" },
              { name: "Projects", path: "/projects" },
              { name: "Blog", path: "/blog" },
              { name: "Contact", path: "/contact" },
            ].map((l) => (
              <Link key={l.path} href={l.path} className="hover:text-primary transition-colors">
                {l.name}
              </Link>
            ))}
          </div>

          {/* Socials + back to top */}
          <div className="flex items-center gap-3">
            {[
              { icon: Github, href: "https://github.com", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
              { icon: Mail, href: "mailto:alex@example.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 ml-1"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/40 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Jaymar Yecyec. Built with React & TailwindCSS.
        </div>
      </div>
    </footer>
  );
}
