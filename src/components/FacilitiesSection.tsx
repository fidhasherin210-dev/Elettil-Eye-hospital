import { useState } from "react";
import { Stethoscope, Microscope, Sparkles, Building2 } from "lucide-react";
import eyehsptl01 from "@/assets/elettil-eye-01.jpg";
import eyehsptl02 from "@/assets/elettil-eye-02.jpg";
import eyehsptl03 from "@/assets/elettil-eye-03.jpg";
import eyehsptl04 from "@/assets/elettil-eye-04.jpg";


const facilities = [
  {
    icon: Stethoscope,
    title: "Personalized Eye Check-up",
    description:
      "Comprehensive personalized eye examinations with detailed assessment and recommendations.",
    image:eyehsptl01,
  },
  {
    icon: Microscope,
    title: "Diagnosis of Eye Problems due to Systemic Diseases",
    description:
      "Comprehensive screening and management of eye problems related to systemic conditions like diabetes and hypertension.",
    image:eyehsptl02,
  },
  {
    icon: Sparkles,
    title: "Specialist in Advanced Techniques",
    description:
      "Our experts provide treatment using cutting-edge technology and advanced surgical procedures.",
    image:eyehsptl03,
  },
  {
    icon: Building2,
    title: "Affordable Treatment Packages",
    description:
      "Cost-effective treatment plans without compromising on quality of care.",
    image:eyehsptl04,
  },
];

const FacilitiesSection = () => {
  const [expanded, setExpanded] = useState(false);

  const primaryColor = "#E84D3D";
  const primaryLight = "#FEF2F1";
  const gradientFrom = "#E84D3D";
  const gradientTo = "#FF6B5B";

  return (
    <section id="facilities" className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-red-50/30 px-4 py-20">
      {/* Header */}
      <div className="relative z-10 mx-auto mb-14 max-w-5xl text-center">
        <div
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-100 px-4 py-2 text-sm font-semibold"
          style={{ backgroundColor: primaryLight, color: primaryColor }}
        >
          <Sparkles size={16} />
          Advanced Facilities
            <Sparkles size={16} />
        </div>

        <h2 className="mb-4 text-3xl font-bold md:text-4xl lg:text-5xl">
          World-Class{" "}
          <span
            style={{
              background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Infrastructure
          </span>
        </h2>

        <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600 md:text-lg">
          Experience exceptional eye care with our state-of-the-art facilities
          and advanced technology.
        </p>
      </div>

      {/* Grid */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-4 items-stretch">
        {facilities.map((facility, index) => {
          const Icon = facility.icon;
          const hideOnMobile = index >= 2 && !expanded;

          return (
            <div key={index} className={hideOnMobile ? "hidden md:block" : ""}>
              <div className="group mx-auto flex h-full max-w-md flex-col overflow-hidden rounded-3xl bg-white shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                {/* Image */}
                <div className="relative h-56 shrink-0 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Icon */}
                  <div
                    className="absolute right-4 top-4 rounded-xl p-3 shadow-xl backdrop-blur-md"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.95)",
                      color: primaryColor,
                    }}
                  >
                    <Icon size={24} strokeWidth={2.2} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-3 text-sm font-semibold text-gray-900 group-hover:text-red-600">
                    {facility.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-gray-600">
                    {facility.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile Button */}
      <div className="mt-10 flex justify-center md:hidden">
        <button
          onClick={() => setExpanded(!expanded)}
          className="rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
          style={{
            background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
          }}
        >
          {expanded ? "Show Less" : "View All Facilities"}
        </button>
      </div>
    </section>
  );
};

export default FacilitiesSection;
