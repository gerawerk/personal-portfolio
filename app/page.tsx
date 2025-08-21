"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  ArrowRight,
  Mail,
  Code,
  Database,
  Smartphone,
  Brain,
  ExternalLink,
  Github,
  Calendar,
  Video,
  Stethoscope,
  Cloud,
  MessageCircle,
  Building,
  DollarSign,
  Layers,
  Linkedin,
  Send,
  Menu,
  X,
  Phone,
  Trophy,
} from "lucide-react"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [showTitle, setShowTitle] = useState(false);


  const animatedWords = ["Hi,", "I'm", "Gerawerk", "Zewudu"]
    const titleWords = ["Full-Stack Developer", "&", "Network Engineer"];

  
useEffect(() => {
    if (!isVisible) return;

    if (!showTitle) {
      // animate name words
      if (currentWordIndex < animatedWords.length - 1) {
        const t = setTimeout(() => setCurrentWordIndex((i) => i + 1), 600);
        return () => clearTimeout(t);
      } else {
        // switch to title after name
        const t = setTimeout(() => {
          setShowTitle(true);
          setCurrentWordIndex(0);
        }, 1200);
        return () => clearTimeout(t);
      }
    } else {
      // animate title words
      if (currentWordIndex < titleWords.length - 1) {
        const t = setTimeout(() => setCurrentWordIndex((i) => i + 1), 600);
        return () => clearTimeout(t);
      } else {
        // loop back to name
        const t = setTimeout(() => {
          setShowTitle(false);
          setCurrentWordIndex(0);
        }, 2000);
        return () => clearTimeout(t);
      }
    }
  }, [currentWordIndex, isVisible, showTitle]);

  const skills = [
    { name: "React", icon: Code },
    { name: "Node.js", icon: Code },
    { name: "Next.js", icon: Code },
    { name: "MongoDB", icon: Database },
    { name: "Express.js", icon: Code },
    { name: "Redux Toolkit", icon: Code },
    { name: "Socket.IO", icon: Code },
    { name: "Tailwind CSS", icon: Smartphone },
    { name: "AI APIs", icon: Brain },
    { name: "TypeScript", icon: Code },
  ]

  const featuredProjects = [
    {
      title: "Event Management System",
      description:
        "Full-stack platform connecting event organizers and vendors with real-time communication, booking management, and comprehensive dashboard features.",
      icon: Calendar,
      image: "/images/event-hub.png",
      techStack: ["React", "Node.js", "MongoDB", "Socket.IO", "Redux Toolkit", "Tailwind CSS"],
      liveDemo: "https://event-hub-vercel.vercel.app/",
      github: "https://github.com/gerawerk/event-hub",
      featured: true,
    },
    {
      title: "AI-based Short Video Generator",
      description:
        "AI-powered tool for creating short videos with coupon restrictions, user dashboard, and automated content generation using advanced AI APIs with Ingest for media processing.",
      icon: Video,
      image: "/images/ai-video-generator.png",
      techStack: ["Next.js", "Remotion", "HuggingFace API", "Ingest", "Tailwind CSS", "TypeScript"],
      liveDemo: "https://ai-based-video-generator.vercel.app/",
      github: "https://github.com/gerawerk/ai-video-generator",
      featured: true,
    },
    {
      title: "Movie Ticket Booking System",
      description:
        "Complete ticket booking platform with interactive seat selection, payment processing, real-time availability updates, and Clerk authentication for secure user management.",
      icon: Smartphone,
      image: "/images/movie-booking.png",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "Clerk", "Payment Gateway"],
      liveDemo: "https://hibret-movies-ticket-booking.vercel.app/",
      github: "https://github.com/gerawerk/movie-booking",
      featured: true,
    },
    {
      title: "TeleHealth Platform",
      description:
        "Healthcare platform enabling appointment booking, consultation history management, and secure patient-doctor communication with telemedicine services.",
      icon: Stethoscope,
      image: "/images/telehealth.png",
      techStack: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO", "WebRTC"],
      liveDemo: "#",
      github: "https://github.com/gerawerk/telehealth-platform",
      featured: true,
    },
  ]

  const otherProjects = [
    {
      title: "Weather Website",
      description: "Real-time weather application with location-based forecasts and interactive maps",
      icon: Cloud,
      techStack: ["MERN Stack", "Weather API", "Geolocation"],
      github: "https://github.com/gerawerk/weather-app",
    },
    {
      title: "Real-time Chat Application",
      description: "Instant messaging platform with group chats, file sharing, and online status",
      icon: MessageCircle,
      techStack: ["Socket.IO", "Redux Toolkit", "React", "Node.js"],
      github: "https://github.com/gerawerk/chat-app",
    },
    {
      title: "Kebele Management System",
      description: "University project for local administrative management and citizen services",
      icon: Building,
      techStack: ["React", "Node.js", "MongoDB", "Express.js"],
      github: "https://github.com/gerawerk/kebele-management",
    },
    {
      title: "Simple E-commerce Platform",
      description: "Basic ecommerce website built during Efuye Gella internship with product catalog and shopping cart",
      icon: DollarSign,
      techStack: ["React", "Node.js", "MongoDB", "Express.js"],
      github: "https://github.com/gerawerk/ecommerce-platform",
    },
    {
      title: "LeetCode Problem Solver",
      description:
        "Solved 300+ coding problems on LeetCode, demonstrating strong algorithmic thinking and problem-solving skills",
      icon: Trophy,
      techStack: ["Data Structures", "Algorithms", "Problem Solving"],
      github: "https://leetcode.com/gerawerk",
    },
    {
      title: "10+ Small Projects",
      description: "Collection of CRUD applications, UI clones, and development tools",
      icon: Layers,
      techStack: ["Various Technologies", "CRUD Operations", "UI/UX"],
      github: "https://github.com/gerawerk",
    },
  ]

  const statistics = [
    { number: "2+", label: "Years Experience" },
    { number: "15+", label: "Technologies" },
    { number: "10+", label: "Projects Completed" },
    { number: "100%", label: "Client Satisfaction" },
  ]

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Name */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center"
            >
              <motion.h1
                className="text-xl font-bold text-foreground cursor-pointer circular-animate"
                whileHover={{ scale: 1.05 }}
                onClick={() => scrollToSection("hero")}
                animate={{ rotateY: [0, 360] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              >
                <span className="text-primary">Gerawerk</span> Zewudu
              </motion.h1>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:flex items-center space-x-8"
            >
              {[
                { name: "Home", id: "hero" },
                { name: "About", id: "about" },
                { name: "Projects", id: "projects" },
                { name: "Statistics", id: "statistics" },
                { name: "Contact", id: "contact" },
              ].map((item, index) => (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="text-muted-foreground hover:text-primary transition-colors duration-200 font-medium"
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.name}
                </motion.button>
              ))}
            </motion.nav>

            {/* Mobile Menu Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="md:hidden p-2 text-muted-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-border/50 py-4"
            >
              <nav className="flex flex-col space-y-4">
                {[
                  { name: "Home", id: "hero" },
                  { name: "About", id: "about" },
                  { name: "Projects", id: "projects" },
                  { name: "Statistics", id: "statistics" },
                  { name: "Contact", id: "contact" },
                ].map((item) => (
                  <button
                    key={item.name}
                    className="text-left text-muted-foreground hover:text-primary transition-colors duration-200 font-medium py-2"
                    onClick={() => scrollToSection(item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </nav>
            </motion.div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 gradient-bg-3" />
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/5 to-secondary/5 rounded-full blur-3xl animate-spin"
            style={{ animationDuration: "20s" }}
          />
        </div>

     <div className="relative z-10 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 min-h-[1.2em]">
          {isVisible && (
            <div className="flex flex-wrap justify-center gap-4">
              {(!showTitle ? animatedWords : titleWords)
                .slice(0, currentWordIndex + 1)
                .map((word, index) => (
                  <motion.span
                    key={`${word}-${index}`}
                    initial={{
                      opacity: 0,
                      x: index % 2 === 0 ? -100 : 100,
                      scale: 0.5,
                    }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut",
                      type: "spring",
                      stiffness: 100,
                    }}
                    className={
                      word === "Gerawerk" || word === "Zewudu"
                        ? "bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
                        : "text-foreground"
                    }
                  >
                    {word}
                  </motion.span>
                ))}
            </div>
          )}
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed"
      >
        Computer Science graduate passionate about building real-world applications using the MERN stack, Next.js, and AI-powered tools.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-medium"
          onClick={() => scrollToSection("projects")}
        >
          View Projects
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg font-medium bg-transparent"
          onClick={() => scrollToSection("contact")}
        >
          <Mail className="mr-2 h-5 w-5" />
          Contact Me
        </Button>
      </motion.div>
    </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-primary rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              className="w-1 h-3 bg-primary rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* About Me Section */}
      <section
        id="about"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-muted/30 via-card/50 to-muted/30"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect my journey and commitment to excellence in software development
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative">
                <div className="w-80 h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20">
                  <img src="/images/profile.jpg" alt="Gerawerk Zewudu" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                  <Code className="w-12 h-12 text-primary-foreground" />
                </div>
              </div>
            </motion.div>

            {/* About Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Who I Am</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I'm a passionate final-year Computer Science student at Addis Ababa University with a deep love for
                  creating innovative web applications. My journey in software development has been driven by curiosity
                  and a desire to solve real-world problems through technology.
                  I'm a passionate Computer Science graduate from Bahir Dar University with a deep love for creating innovative web applications. My journey in software development has been driven by curiosity and a desire to solve real-world problems through technology.
                 </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Specializing in the MERN stack and Next.js, I've built full-stack applications ranging from event
                  management platforms to AI-powered tools. I'm particularly interested in integrating AI capabilities
                  into web applications and creating seamless user experiences.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  With over 300 problems solved on LeetCode and hands-on experience from my internship at Efuye Gella, I
                  combine strong algorithmic thinking with practical development skills to deliver robust solutions.
                </p>
              </div>

              {/* Skills Grid */}
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-4">Technical Skills</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 border border-transparent hover:border-primary/20"
                    >
                      <skill.icon className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-muted/10 to-primary/5"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing my most impactful projects that demonstrate full-stack development skills and innovative
              problem-solving
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                className="group"
              >
                <Card className="overflow-hidden bg-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 right-4 p-2 bg-gradient-to-br from-primary/90 to-secondary/90 rounded-lg backdrop-blur-sm shadow-lg">
                      <project.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-card-foreground mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                    <div className="mb-6">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-primary-foreground shadow-md hover:shadow-lg transition-all duration-300"
                        onClick={() => window.open(project.liveDemo, "_blank")}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-primary/30 text-primary hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground bg-transparent transition-all duration-300"
                        onClick={() => window.open(project.github, "_blank")}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-6">
              Want to see more of my work? Check out my other projects and experiments.
            </p>
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 bg-transparent"
              onClick={() => scrollToSection("other-projects")}
            >
              View All Projects
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Other Projects Section */}
      <section
        id="other-projects"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-muted/30 via-card/30 to-muted/30"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Other Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Additional projects and experiments that showcase my versatility and continuous learning journey
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="p-6 bg-card border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-2 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-2 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
                      <project.icon className="w-5 h-5 text-primary group-hover:text-secondary transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-medium bg-primary/5 text-primary rounded border border-primary/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start text-primary hover:bg-primary/10 hover:text-primary p-0 h-auto"
                    onClick={() => window.open(project.github, "_blank")}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    View on GitHub
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section
        id="statistics"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-primary/5 to-secondary/5"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Professional Achievements</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect my journey and commitment to excellence in software development
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <Card className="p-8 bg-gradient-to-br from-card via-card/90 to-primary/5 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                  <div className="space-y-2">
                    <motion.h3
                      className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                      viewport={{ once: true }}
                    >
                      {stat.number}
                    </motion.h3>
                    <p className="text-muted-foreground font-medium">{stat.label}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-muted/10 to-secondary/5"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Let's Connect</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Reach out for opportunities, collaborations, or just a friendly chat about technology and innovation.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">Get In Touch</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I'm always interested in discussing new opportunities, innovative projects, and connecting with fellow
                  developers. Whether you have a project in mind or just want to chat about the latest in web
                  development and AI, I'd love to hear from you.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20"
                  onClick={() => window.open("mailto:gerawerkzewudu2121@gmail.com", "_blank")}
                >
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Email</h4>
                    <p className="text-sm text-muted-foreground">gerawerkzewudu2121@gmail.com</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20"
                  onClick={() => window.open("tel:+251987755878", "_blank")}
                >
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">Phone</h4>
                    <p className="text-sm text-muted-foreground">+251 987 755 878</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20"
                  onClick={() => window.open("https://linkedin.com/in/gerawerk", "_blank")}
                >
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg">
                    <Linkedin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">LinkedIn</h4>
                    <p className="text-sm text-muted-foreground">Connect with me professionally</p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5 transition-all duration-300 cursor-pointer border border-transparent hover:border-primary/20"
                  onClick={() => window.open("https://github.com/gerawerk", "_blank")}
                >
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg">
                    <Github className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">GitHub</h4>
                    <p className="text-sm text-muted-foreground">Check out my code and projects</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Card className="p-8 bg-gradient-to-br from-primary/5 via-card to-secondary/5 border-primary/20 shadow-xl">
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <Send className="w-8 h-8 text-primary" />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Ready to Start a Conversation?</h3>
                    <p className="text-muted-foreground mb-6">
                      I'm currently open to new opportunities and exciting projects. Let's discuss how we can work
                      together to create something amazing.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Button
                      size="lg"
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300"
                      onClick={() =>
                        window.open(
                          "mailto:gerawerkzewudu2121@gmail.com?subject=Let's Connect!&body=Hi Gerawerk,%0D%0A%0D%0AI came across your portfolio and would love to connect...",
                          "_blank",
                        )
                      }
                    >
                      <Mail className="w-5 h-5 mr-2" />
                      Send Me an Email
                    </Button>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-primary/20 text-primary hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground bg-transparent transition-all duration-300"
                        onClick={() => window.open("https://linkedin.com/in/gerawerk", "_blank")}
                      >
                        <Linkedin className="w-4 h-4 mr-2" />
                        LinkedIn
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 border-primary/20 text-primary hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-primary-foreground bg-transparent transition-all duration-300"
                        onClick={() => window.open("https://github.com/gerawerk", "_blank")}
                      >
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-black to-gray-800 border-t border-gray-700">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* About Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <h3 className="text-xl font-bold text-white mb-4">
                <span className="text-blue-400">Gerawerk</span> Zewudu
              </h3>
              <p className="text-gray-300 leading-relaxed mb-6 max-w-md">
                Full-stack developer passionate about creating innovative, scalable web applications and exploring the
                intersection of development and AI technology. Building the future one line of code at a time.
              </p>
              <div className="flex gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-blue-400 p-2 h-auto bg-gray-800/50 hover:bg-blue-500/10 rounded-lg transition-all duration-300"
                  onClick={() => window.open("mailto:gerawerkzewudu2121@gmail.com", "_blank")}
                >
                  <Mail className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-blue-400 p-2 h-auto bg-gray-800/50 hover:bg-blue-500/10 rounded-lg transition-all duration-300"
                  onClick={() => window.open("https://linkedin.com/in/gerawerk", "_blank")}
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-blue-400 p-2 h-auto bg-gray-800/50 hover:bg-blue-500/10 rounded-lg transition-all duration-300"
                  onClick={() => window.open("https://github.com/gerawerk", "_blank")}
                >
                  <Github className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { name: "About", id: "about" },
                  { name: "Skills", id: "about" },
                  { name: "Projects", id: "projects" },
                  { name: "Statistics", id: "statistics" },
                  { name: "Contact", id: "contact" },
                ].map((link) => (
                  <li key={link.name}>
                    <button
                      className="text-gray-300 hover:text-blue-400 transition-colors duration-200 text-left"
                      onClick={() => scrollToSection(link.id)}
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-3">
                <li className="text-gray-300">Frontend Development</li>
                <li className="text-gray-300">Backend Development</li>
                <li className="text-gray-300">Full-Stack Solutions</li>
                <li className="text-gray-300">AI Integration</li>
                <li className="text-gray-300">Web Applications</li>
              </ul>
            </motion.div>
          </div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
            className="border-t border-gray-700 pt-8 mb-8"
          >
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">gerawerkzewudu2121@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">+251 987 755 878</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            viewport={{ once: true }}
            className="border-t border-gray-700 pt-8 text-center"
          >
            <p className="text-gray-300 mb-2">© 2025 Gerawerk Zewudu. All rights reserved.</p>
            <p className="text-sm text-gray-400">
              Made with <span className="text-red-500">♥</span> using Next.js, TypeScript & Tailwind CSS
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
