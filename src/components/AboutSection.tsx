import { useState } from "react";
import { Heart, Target, Users, Award, Sparkles, Eye, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import eyeImage from "@/assets/hero-eye-care.jpg"; // Make sure to import your image

const stats = [
  { icon: Users, value: "50,000+", label: "Happy Patients", color: "from-blue-500 to-blue-600" },
  { icon: Award, value: "25+", label: "Years Experience", color: "from-emerald-500 to-emerald-600" },
  { icon: Heart, value: "15+", label: "Expert Doctors", color: "from-purple-500 to-purple-600" },
  { icon: Target, value: "98%", label: "Success Rate", color: "from-amber-500 to-amber-600" },
];

const features = [
  { icon: Eye, title: "Advanced Diagnostics", description: "Latest technology for accurate diagnosis" },
  { icon: Clock, title: "24/7 Emergency", description: "Round-the-clock emergency services" },
  { icon: Shield, title: "Safe Procedures", description: "Highest safety standards maintained" },
  { icon: Sparkles, title: "Modern Equipment", description: "State-of-the-art surgical tools" },
];

const AboutSection = () => {
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);

  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-20 right-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.15, scale: 1.1 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 1 }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="container-custom relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Image Side */}
          <motion.div 
           className="relative pt-16">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-2 border-border/30 group">
              {/* Main Image */}
              <motion.img
                src={eyeImage}
                alt="Modern Eye Hospital Interior"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
              
              {/* Animated rings */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-48 h-48 rounded-full border-2 border-primary/30"
                />
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.05, 0.2] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
                  className="absolute w-64 h-64 rounded-full border-2 border-primary/20"
                />
              </div>

            </div>

            {/* Features Grid - Bottom of Image
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-2 gap-4 mt-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="group p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/30 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground text-sm mb-1">
                        {feature.title}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div> */}
          </motion.div>

          {/* Content Side */}
          <motion.div variants={containerVariants} className="space-y-8">
            {/* Badge */}
            <motion.span
              
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold"
            >
              <Sparkles className="w-4 h-4" />
              About EH Eye Hospital
               <Sparkles className="w-4 h-4" />
            </motion.span>

            {/* Title */}
            <motion.div >
              <h2 className="text-3xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Your Vision is Our
                <span className="block mt-2 relative">
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                    Top Priority
                  </span>
                 
                </span>
              </h2>
            </motion.div>

            {/* Description */}
          <motion.div className="space-y-4">
  <p className="text-muted-foreground leading-relaxed">
    Inaugurated on February 3, 2025,{" "}
    <span className="font-semibold text-foreground">
      EH Eye Hospital
    </span>{" "}
    was established with a clear vision to deliver comprehensive and high-quality eye care services. We provide full-time ophthalmic care supported by advanced diagnostic facilities, modern surgical procedures, and a fully equipped optical store offering complete vision solutions.
  </p>

  <p className="text-muted-foreground leading-relaxed">
    The strong response from patients since our inception reflects the growing
    demand for specialized and trustworthy eye care. With a focus on precision,
    compassion, and excellence, EH Eye Hospital continues to build a strong
    foundation for future expansion into additional medical specialties.
  </p>
</motion.div>


        
            {/* CTA Button */}
            <motion.div
              
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
             
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating elements */}
   
    </section>
  );
};

export default AboutSection;