import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

export function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-center pt-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
                <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse" />
                Available for new opportunities
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6">
                Hi, I'm Alex. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">
                  Full Stack Developer
                </span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto md:mx-0">
                I build exceptional and accessible digital experiences for the web. 
                Currently a Computer Science student focused on React, Node, and scalable systems.
              </p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <Link href="/projects">
                  <Button size="lg" className="h-12 px-8 text-base group">
                    View My Work
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </Button>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-blue-600 rounded-3xl rotate-6 opacity-20 blur-xl"></div>
              <div className="absolute inset-0 border border-primary/20 rounded-3xl -rotate-3 transition-transform hover:rotate-0 duration-500"></div>
              <img 
                src="/profile.png" 
                alt="Alex Rivera" 
                className="w-full h-full object-cover rounded-3xl shadow-2xl relative z-10"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
