import { motion } from "framer-motion";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import {
  GraduationCap, Code2, Heart, MapPin, Calendar,
  Coffee, BookOpen, Gamepad2, Music, Award, ExternalLink
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const TIMELINE = [
  {
    year: "2023 – Present",
    title: "Bachelor of Science in Computer Science",
    place: "University of the Philippines",
    description: "Focusing on software engineering, algorithms, and system design. Dean's Lister.",
    icon: GraduationCap,
    type: "education",
  },
  {
    year: "2024",
    title: "Full Stack Developer (Freelance)",
    place: "Remote",
    description: "Built client websites and web apps using React, Node.js, and PostgreSQL. Delivered 4+ projects.",
    icon: Code2,
    type: "work",
  },
  {
    year: "2023",
    title: "Open Source Contributor",
    place: "GitHub",
    description: "Contributed UI improvements and bug fixes to several open-source React component libraries.",
    icon: Award,
    type: "achievement",
  },
  {
    year: "2022 – 2023",
    title: "Senior High School — STEM Track",
    place: "Philippine Science High School",
    description: "Graduated with honors. Led the school's coding club and organized inter-school hackathons.",
    icon: GraduationCap,
    type: "education",
  },
];

const SKILLS_DETAILED = [
  { name: "React / Next.js", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Node.js / Express", level: 82 },
  { name: "TailwindCSS", level: 95 },
  { name: "PostgreSQL", level: 75 },
  { name: "Python", level: 70 },
];

const INTERESTS = [
  { icon: Coffee, label: "Coffee Enthusiast" },
  { icon: BookOpen, label: "Avid Reader" },
  { icon: Gamepad2, label: "Gamer" },
  { icon: Music, label: "Music Lover" },
];

const typeColor: Record<string, string> = {
  education: "bg-violet-500/15 border-violet-500/30 text-violet-400",
  work: "bg-blue-500/15 border-blue-500/30 text-blue-400",
  achievement: "bg-amber-500/15 border-amber-500/30 text-amber-400",
};

export function About() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">

        {/* Hero banner */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">

              {/* Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-shrink-0"
              >
                <div className="w-44 md:w-52 rounded-2xl overflow-hidden border border-border/60 shadow-xl">
                  <img
                    src="/profile.png"
                    alt="Jaymar Yecyec"
                    className="w-full aspect-[3/4] object-cover object-top"
                  />
                  <div className="bg-card px-4 py-3 border-t border-border/60">
                    <p className="text-sm font-bold text-foreground">Jaymar Yecyec</p>
                    <p className="text-xs text-primary font-medium">Full Stack Developer</p>
                  </div>
                </div>
              </motion.div>

              {/* Bio */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex-1 text-center md:text-left"
              >
                <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">About Me</p>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                  Hey, I'm Jaymar Yecyec
                </h1>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-sm text-muted-foreground mb-5">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-primary" />
                    Philippines · Remote
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-primary" />
                    CS Student
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-primary" />
                    Class of 2027
                  </span>
                </div>
                <div className="space-y-3 text-muted-foreground leading-relaxed mb-6">
                  <p>
                    I'm a passionate Full Stack Developer and Computer Science student with a love for building
                    clean, purposeful web applications. I believe that great software isn't just functional —
                    it should be a pleasure to use.
                  </p>
                  <p>
                    My journey started when I was 16, automating repetitive tasks with Python scripts.
                    That curiosity quickly evolved into a full-on obsession with the web, design systems,
                    and scalable architecture.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {["React", "TypeScript", "Node.js", "TailwindCSS", "PostgreSQL"].map((s) => (
                    <Badge key={s} variant="secondary" className="text-xs px-3 py-1">
                      {s}
                    </Badge>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-6 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Skills</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">What I Work With</h2>
            </motion.div>

            <div className="space-y-5">
              {SKILLS_DETAILED.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                >
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span>{skill.name}</span>
                    <span className="text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.07, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-primary to-purple-400"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16">
          <div className="container mx-auto px-6 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Journey</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Education & Experience</h2>
            </motion.div>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

              <div className="space-y-8">
                {TIMELINE.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex gap-5 pl-14 relative"
                  >
                    {/* Icon bubble */}
                    <div className={`absolute left-0 w-10 h-10 rounded-full border flex items-center justify-center flex-shrink-0 ${typeColor[item.type]}`}>
                      <item.icon className="h-4 w-4" />
                    </div>

                    <div className="flex-1 bg-card border border-border/60 rounded-2xl p-5 hover:border-primary/30 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                        <h3 className="font-bold text-base">{item.title}</h3>
                        <span className="text-xs text-muted-foreground whitespace-nowrap">{item.year}</span>
                      </div>
                      <p className="text-sm text-primary font-medium mb-2">{item.place}</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interests */}
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-6 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-2">Beyond Code</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">Things I Love</h2>
            </motion.div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {INTERESTS.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-card border border-border/60 rounded-2xl p-5 flex flex-col items-center gap-3 text-center hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="container mx-auto px-6 max-w-2xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Heart className="h-8 w-8 text-primary mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold mb-3">Let's Build Something Together</h2>
              <p className="text-muted-foreground mb-6">
                I'm always open to new projects, collaborations, and opportunities.
                Don't hesitate to reach out!
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-opacity"
              >
                Get In Touch <ExternalLink className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
