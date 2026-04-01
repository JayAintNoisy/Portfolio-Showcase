import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">About Me</h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I'm a passionate Full Stack Developer and Computer Science student with a deep interest in building modern web applications. My journey into programming started when I first discovered the power of automating simple tasks, which quickly evolved into a love for crafting complete software solutions.
            </p>
            <p>
              I specialize in the JavaScript ecosystem, particularly React and Node.js, but I'm always eager to learn new technologies. I believe in writing clean, maintainable code and creating intuitive user experiences that solve real-world problems.
            </p>
            <p>
              When I'm not coding, you can find me contributing to open-source projects, writing technical blog posts, or exploring the latest developments in web architecture.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
