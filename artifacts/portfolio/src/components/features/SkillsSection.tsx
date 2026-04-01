import { motion } from "framer-motion";

const SKILL_GROUPS = [
  {
    category: "Frontend",
    color: "from-violet-500/20 to-purple-500/10",
    borderColor: "border-violet-500/20",
    skills: ["React", "Next.js", "TypeScript", "TailwindCSS", "Framer Motion"],
  },
  {
    category: "Backend",
    color: "from-blue-500/20 to-cyan-500/10",
    borderColor: "border-blue-500/20",
    skills: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM", "REST APIs"],
  },
  {
    category: "Tools & More",
    color: "from-pink-500/20 to-rose-500/10",
    borderColor: "border-pink-500/20",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Python"],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function SkillsSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">Skills</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">My Technical Stack</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tools and technologies I rely on to build modern, scalable applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: gi * 0.1 }}
              className={`rounded-2xl border ${group.borderColor} bg-gradient-to-br ${group.color} p-6`}
            >
              <h3 className="font-bold text-sm uppercase tracking-wider text-foreground mb-4 opacity-70">
                {group.category}
              </h3>
              <motion.ul
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-2"
              >
                {group.skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={item}
                    className="flex items-center gap-2.5 text-sm font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
