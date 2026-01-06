import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Linkedin, Mail } from "lucide-react";
import doctor1 from "@/assets/doctor-1.jpg";
import doctor2 from "@/assets/doctor-2.jpg";
import doctor3 from "@/assets/doctor-3.jpg";
import doctor4 from "@/assets/doctor-4.jpg";

const doctors = [
  {
    name: "Dr. Priya Sharma",
    qualification: "MBBS, MS (Ophth), FRCS",
    specialization: "Cataract & Refractive Surgery",
    experience: "18 Years",
    image: doctor1,
  },
  {
    name: "Dr. Rajesh Kumar",
    qualification: "MBBS, DNB, Fellowship Retina",
    specialization: "Vitreo-Retinal Surgery",
    experience: "15 Years",
    image: doctor2,
  },
  {
    name: "Dr. Ananya Patel",
    qualification: "MBBS, MS, Fellowship Glaucoma",
    specialization: "Glaucoma Specialist",
    experience: "12 Years",
    image: doctor3,
  },
  {
    name: "Dr. Vikram Singh",
    qualification: "MBBS, MS, Pediatric Ophth",
    specialization: "Pediatric Eye Care",
    experience: "10 Years",
    image: doctor4,
  },
];

const DoctorsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="doctors" className="section-padding bg-background relative overflow-hidden" ref={ref}>
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-primary">
            Our Specialists
          </span>
          <h2 className="mb-6 text-3xl font-extrabold text-foreground md:text-4xl lg:text-5xl text-balance">
            Meet Our <span className="gradient-text">Expert Doctors</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our team of highly qualified ophthalmologists brings decades of combined
            experience and specialized expertise to your eye care.
          </p>
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + index * 0.1 }}
              className="group"
            >
              <div className="card-elevated overflow-hidden">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  
                  {/* Experience Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground shadow-lg">
                      <Award className="h-3.5 w-3.5" />
                      {doctor.experience}
                    </span>
                  </div>

                  {/* Hover Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                    <div className="flex gap-2">
                      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white transition-colors hover:bg-primary">
                        <Linkedin className="h-5 w-5" />
                      </button>
                      <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm text-white transition-colors hover:bg-primary">
                        <Mail className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="mb-1 text-lg font-bold text-foreground">
                    {doctor.name}
                  </h3>
                  <p className="mb-2 text-sm font-semibold text-primary">{doctor.specialization}</p>
                  <p className="text-xs text-muted-foreground">{doctor.qualification}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
