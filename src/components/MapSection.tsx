import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const MapSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleGetDirections = () => {
    window.open(
      "https://www.google.com/maps/dir/?api=1&destination=19.0760,72.8777",
      "_blank"
    );
  };

  return (
    <section className="section-padding bg-secondary" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">
            Find Us
          </span>
          <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
            Our Location
          </h2>
          <p className="text-lg text-muted-foreground">
            Conveniently located in the heart of the city with easy access to
            public transport and ample parking.
          </p>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-hidden rounded-2xl border border-border"
        >
          <div className="aspect-video w-full">
            <iframe
              src=""
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="VisionCare Eye Hospital Location"
            />
          </div>
        </motion.div>

        {/* Address Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-8 max-w-xl"
        >
          <div className="card-elevated flex flex-col items-center gap-4 p-6 text-center sm:flex-row sm:text-left">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
              <MapPin className="h-7 w-7 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="mb-1 font-semibold text-foreground">
                VisionCare Eye Hospital
              </h3>
              <p className="text-muted-foreground">
                123, Medical Plaza, Healthcare District, Mumbai, Maharashtra 400001
              </p>
            </div>
            <Button className="gap-2" onClick={handleGetDirections}>
              <Navigation className="h-4 w-4" />
              Get Directions
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MapSection;
