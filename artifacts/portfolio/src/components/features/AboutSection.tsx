import { motion } from "framer-motion";
import { Code2, GraduationCap, Heart, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    desc: "I write readable, maintainable code following best practices and modern patterns.",
  },
  {
    icon: GraduationCap,
    title: "Always Learning",
    desc: "CS student constantly exploring new technologies, frameworks, and architectural concepts.",
  },
  {
    icon: Zap,
    title: "Fast Builder",
    desc: "From idea to deployment — I move quickly without sacrificing quality or attention to detail.",
  },
  {
    icon: Heart,
    title: "User-Focused",
    desc: "Every decision is made with the end user in mind — intuitive, accessible, and delightful.",
  },
];

export function AboutSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-muted/30 -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">About Me</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Crafting digital experiences with purpose
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate Full Stack Developer and Computer Science student driven by a deep love for building
                modern web applications. My journey started with automating small tasks and quickly grew into a
                full-on obsession with software craftsmanship.
              </p>
              <p>
                I specialize in the JavaScript ecosystem — React, Node.js, and TypeScript — but I'm always eager
                to explore new tools. I believe clean, intentional code is the foundation of every great product.
              </p>
              <p>
                Outside of coding, you'll find me contributing to open-source, writing technical posts, or
                diving into the latest trends in web architecture.
              </p>
            </div>
          </motion.div>

          {/* Highlights grid */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card border border-border/60 rounded-2xl p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <item.icon className="h-4.5 w-4.5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
