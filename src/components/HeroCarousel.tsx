import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  Clock,
  Shield,
  Users,
  Pill,
  Heart,
} from "lucide-react";

import slide1 from "@/assets/elettil-eye-hsptl-01.jpg";
import slide2 from "@/assets/elettil-eye-hsptl-02.jpg";
import slide3 from "@/assets/elettil-eye-hsptl-03.jpg";


const heroSlides = [
{
  id: 1,
  title: "Clear Vision",
  highlight: "You Can Trust",
  description:
    "Delivering world-class eye care with advanced technology, skilled ophthalmologists, and a patient-first approach.",
  image: slide1,
  icon: Shield,
  color: "#E84D3D",
  stats: { icon: Users, value: "20,000+", label: "Successful Treatments" },
},

{
  id: 2,
  title: "Advanced Care",
  highlight: "When You Need It",
  description:
    "Complete eye care services including cataract, glaucoma, and LASIK treatments with modern technology and precision.",
  image: slide2,
  icon: Clock,
  color: "#E84D3D",
  stats: { icon: Heart, value: "24/7", label: "Emergency Eye Care" },
},
{
  id: 3,
  title: "Professional Vision",
  highlight: "Made Personal",
  description:
    "From routine eye check-ups to advanced surgeries, we provide compassionate, patient-focused eye care tailored to your vision needs.",
  image: slide3,
  icon: Pill,
  color: "#E84D3D",
  stats: { icon: Shield, value: "100%", label: "Advanced & Safe Care" },
},

];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const progressRef = useRef<NodeJS.Timeout>();

  const slide = heroSlides[current];

  const goToSlide = (index: number) => {
    if (index === current || isTransitioning) return;
    setIsTransitioning(true);
    setProgress(0);

    setTimeout(() => setCurrent(index), 300);
    timeoutRef.current = setTimeout(() => {
      setIsTransitioning(false);
    }, 800);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isTransitioning) {
        goToSlide((current + 1) % heroSlides.length);
      }
    }, 5000);

    return () => clearInterval(timer);
  }, [current, isTransitioning]);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 0.4));
    }, 20);

    progressRef.current = progressTimer;
    return () => clearInterval(progressTimer);
  }, [current]);

  useEffect(() => {
    return () => {
      timeoutRef.current && clearTimeout(timeoutRef.current);
      progressRef.current && clearInterval(progressRef.current);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen overflow-hidden bg-slate-900">
      {/* Background Images */}
      <div className="absolute inset-0">
        {heroSlides.map((s, index) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${s.image})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-[90vh] md:min-h-screen items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl">
            {/* Title */}
            <h1
              className="pt-8 mb-6 text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight animate-fadeInUp"
              style={{ animationDelay: "0.3s" }}
            >
              {slide.title}{" "}
              <span
                className="block mt-2 bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent"
                style={{
                  textShadow: `0 0 40px ${slide.color}40`,
                }}
              >
                {slide.highlight}
              </span>
            </h1>

            {/* Description */}
            <p
              className="mb-10 text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed animate-fadeInUp"
              style={{ animationDelay: "0.4s" }}
            >
              {slide.description}
            </p>

            {/* CTA */}
          <a
  href="#contact"
  className="group inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white transition-all hover:scale-105 animate-fadeInUp"
  style={{
    animationDelay: "0.5s",
    background: `linear-gradient(135deg, ${slide.color}, #c74031)`,
    boxShadow: `0 10px 40px ${slide.color}40`,
  }}
>
  Get Started
  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
</a>

          </div>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 backdrop-blur-md">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className="relative h-2 rounded-full transition-all overflow-hidden"
              style={{
                width: i === current ? "48px" : "12px",
                backgroundColor:
                  i === current
                    ? slide.color
                    : "rgba(255,255,255,0.3)",
              }}
            >
              {i === current && (
                <div
                  className="absolute inset-0 bg-white/30"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default HeroCarousel;
