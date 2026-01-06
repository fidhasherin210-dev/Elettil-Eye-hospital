import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Eye,
  Scan,
  Shield,
  Baby,
  Sparkles,
  Stethoscope,
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Personalized Eye Check-up",
    description:
      "Comprehensive eye examinations with detailed assessment and personalized care recommendations.",
    bg: "#E84D3D",
  },
  {
    icon: Eye,
    title: "Cataract Surgery",
    description:
      "Advanced phacoemulsification with premium IOL implants for crystal-clear vision restoration.",
    bg: "#4A5A6A",
  },
  {
    icon: Shield,
    title: "Glaucoma Treatment",
    description:
      "Early detection and management with the latest laser and surgical interventions.",
    bg: "#E84D3A",
  },
  {
    icon: Sparkles,
    title: "LASIK Surgery",
    description:
      "Bladeless, painless vision correction with state-of-the-art femtosecond laser technology.",
    bg: "#4A5A6A",
  },
  {
    icon: Baby,
    title: "Pediatric Eye Care",
    description:
      "Specialized care for children's eye health including squint correction and amblyopia treatment.",
    bg: "#E84D3D",
  },
  {
    icon: Scan,
    title: "Contact Lenses & Spectacles",
    description:
      "Professional fitting and guidance for contact lenses and spectacles to suit your vision needs.",
    bg: "#4A5A6A",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="services"
      ref={ref}
      className="relative overflow-hidden section-padding"
    >
      {/* Background */}
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold">
            <Sparkles className="w-4 h-4" />
            Our Services
            <Sparkles className="w-4 h-4" />
          </span>

          <h2 className="mb-6 pt-4 text-3xl font-extrabold text-foreground md:text-4xl lg:text-5xl">
            Comprehensive <span className="gradient-text">Eye Care</span> Services
          </h2>

          <p className="text-lg text-muted-foreground">
            From routine checkups to advanced surgical procedures, we offer a
            full spectrum of ophthalmology services under one roof.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const hideOnMobile = index >= 2 && !expanded;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`group relative overflow-hidden p-8 card-elevated
                  ${hideOnMobile ? "hidden md:block" : ""}
                `}
              >
                {/* Accent Line */}
                <div
                  style={{ backgroundColor: service.bg }}
                  className="absolute left-0 right-0 top-0 h-1 opacity-0 transition-opacity group-hover:opacity-100"
                />

                {/* Icon */}
                <div
                  style={{ backgroundColor: service.bg }}
                  className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-all group-hover:scale-110"
                >
                  <service.icon className="h-6 w-6 text-white" />
                </div>

                <h3 className="mb-3 text-base font-bold text-foreground">
                  {service.title}
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* View More / Hide Button (Mobile only) */}
        <div className="mt-10 flex justify-center md:hidden">
          <button
            onClick={() => setExpanded(!expanded)}
            className="rounded-xl bg-[#E84D3D] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#d64032]"
          >
            {expanded ? "Hide Services" : "View More Services"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
