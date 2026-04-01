import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Ambient glow backgrounds */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-24">

          {/* Text side */}
          <div className="flex-1 text-center md:text-left order-2 md:order-1">

            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-8"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Available for new opportunities
            </motion.div>

            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-base md:text-lg font-medium text-muted-foreground tracking-wide mb-2"
            >
              Hi there, I'm
            </motion.p>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-3"
            >
              Jaymar Yecyec
            </motion.h1>

            {/* Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="mb-6"
            >
              <span className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-pink-400">
                Full Stack Developer
              </span>
              <span className="text-xl md:text-2xl font-semibold text-muted-foreground"> & CS Student</span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
              className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed"
            >
              I build exceptional, accessible digital experiences for the web.
              Passionate about clean code, modern architecture, and turning complex
              problems into elegant solutions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4"
            >
              <Link href="/projects">
                <Button size="lg" className="h-11 px-7 text-sm font-semibold group rounded-xl">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="h-11 px-7 text-sm font-semibold rounded-xl border-border hover:border-primary/50 hover:bg-primary/5">
                  <Download className="mr-2 h-4 w-4" />
                  Get In Touch
                </Button>
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex gap-8 mt-12 justify-center md:justify-start"
            >
              {[
                { value: "4+", label: "Projects Built" },
                { value: "2+", label: "Years Coding" },
                { value: "100%", label: "Passion Driven" },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Photo side */}
          <motion.div
            className="flex-shrink-0 order-1 md:order-2"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="relative">
              {/* Subtle glow behind the card */}
              <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-2xl scale-105 -z-10" />

              {/* Formal photo card */}
              <div className="relative w-56 md:w-64 lg:w-72 rounded-2xl overflow-hidden border border-primary/30 shadow-2xl shadow-primary/15">
                {/* Top accent bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-primary via-purple-400 to-pink-400" />
                <div className="bg-muted/30 flex items-end justify-center" style={{ minHeight: "260px" }}>
                  <img
                    src="/profile-nobg.png"
                    alt="Jaymar Yecyec"
                    className="w-full object-contain object-bottom"
                    style={{ maxHeight: "280px" }}
                  />
                </div>
                {/* Bottom name strip */}
                <div className="bg-card/95 backdrop-blur-sm px-4 py-3 border-t border-border/60">
                  <p className="text-sm font-bold text-foreground">Jaymar Yecyec</p>
                  <p className="text-xs text-primary font-medium">Full Stack Developer</p>
                </div>
              </div>

              {/* Open to work badge */}
              <div className="absolute -bottom-3 -right-3 bg-card border border-border rounded-2xl px-3 py-2 shadow-lg flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-semibold text-foreground">Open to work</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
