import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Award, 
  Cpu, 
  Wallet, 
  Users, 
  ThumbsUp,
  CheckCircle2,
  Sparkles
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Experienced Doctors",
    description: "Our team includes award-winning specialists with international training and decades of experience.",
  },

  {
    icon: Users,
    title: "Friendly Staff",
    description: "From reception to recovery, our compassionate team ensures a comfortable and reassuring experience.",
  },
  {
    icon: ThumbsUp,
    title: "High Patient Satisfaction",
    description: "With a 98% satisfaction rate, we take pride in the trust our patients place in us.",
  },
];

const WhyChooseUsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
               <motion.span
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold"
          >
            <Sparkles className="w-4 h-4" />
            Facilities & Technology
            <Sparkles className="w-4 h-4" />
          </motion.span>
            <h2 className="mb-6 text-3xl font-bold text-foreground md:text-4xl pt-4">
              The Trusted Choice for Eye Care
            </h2>
<p className="mb-8 text-base text-muted-foreground">
  Our team of experienced ophthalmologists and skilled support staff are committed to delivering personalized care for every patient. From routine eye check-ups to advanced surgeries, EH Eye Hospital ensures a comfortable and professional experience for all.
</p>

            {/* Checklist */}
            <div className="space-y-4">
              {[
                  "Ophthalmologists for eye-related issues",
  "Cataract surgery",
  "LASIK surgery",
  "Affordable treatment packages",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Reasons Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className={`card-elevated p-5 ${index === reasons.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <reason.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 font-semibold text-foreground">{reason.title}</h3>
                <p className="text-sm text-muted-foreground">{reason.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
