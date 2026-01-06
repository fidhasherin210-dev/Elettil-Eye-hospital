import { motion } from "framer-motion";
import { Phone, Calendar, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-eye-care.jpg";

const HeroSection = () => {
  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section  className="relative min-h-screen overflow-hidden bg-secondary pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container-custom section-padding relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
              Trusted Eye Care Since 1995
            </span>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl">
              Advanced Eye Care for{" "}
              <span className="text-primary">Clearer Vision</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Experience world-class ophthalmology care with our team of expert
              specialists. From routine checkups to advanced surgeries, we're
              committed to preserving and enhancing your vision.
            </p>

            {/* Trust Indicators */}
            <div className="mb-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              {["50,000+ Happy Patients", "25+ Years Experience", "15+ Specialist Doctors"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>{item}</span>
                  </div>
                )
              )}
            </div>

            {/* CTAs */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button size="lg" className="gap-2" onClick={() => handleScroll("#contact")}>
                <Calendar className="h-5 w-5" />
                Book Appointment
              </Button>
              <Button size="lg" variant="outline" className="gap-2" asChild>
                <a href="tel:+919876543210">
                  <Phone className="h-5 w-5" />
                  Call Now: +91 98765 43210
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square overflow-hidden rounded-3xl lg:aspect-[4/5]">
              <img
                src={heroImage}
                alt="Professional eye doctor examining a patient with modern ophthalmology equipment"
                className="h-full w-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -left-4 bottom-8 rounded-xl border border-border bg-card p-4 shadow-lg md:-left-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">98%</p>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
