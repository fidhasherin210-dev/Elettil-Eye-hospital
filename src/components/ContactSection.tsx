import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Send,
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "43/A, Elettil Vattoli, Kizhakkoth, Koduvally 673572",
     bg: "#E84D3D",
    
  },
  {
    icon: Phone,
    title: "Phone",
    content: "8075160061",
    link: "phone:8075160061",
   bg: "#4A5A6A",
  },
  {
    icon: Mail,
    title: "Email",
    content: "elettilhospital@gmail.com",
    link: "mailto:elettilhospital@gmail.com",
    bg: "#E84D3D",
  },
  {
    icon: Clock,
    title: "Working Hours",
    content: "24 / 7",
    bg: "#4A5A6A",
  },
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const whatsappNumber = "918075160061";

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
New Enquiry 🏥

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}
    `;

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-b from-muted/30 to-background relative overflow-hidden"
    >
      {/* Background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="section-container relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
         <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full 
bg-[#E84D3D]/10 border border-[#E84D3D]/30 text-[#E84D3D] 
text-sm font-semibold mb-4">
  <Sparkles className="w-4 h-4" />
  Get In Touch
  <Sparkles className="w-4 h-4" />
</span>


          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Contact <span className="text-gradient">Us</span>
          </h2>

          <p className="text-muted-foreground text-lg">
            Have questions or need assistance? We're here to help you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left – Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <div
                key={info.title}
                className="group flex gap-4 p-5 rounded-2xl bg-card border border-border/50 hover:shadow-xl transition-all"
              >
                {/* Icon */}
                <div
                  style={{ backgroundColor: info.bg }}
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg transition-all group-hover:scale-110 group-hover:rotate-6"
                >
                  <info.icon className="w-7 h-7 text-white" />
                </div>

                {/* Text */}
                <div>
                  <h3 className="font-bold text-foreground mb-1">
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-muted-foreground text-sm hover:text-primary"
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-muted-foreground text-sm">
                      {info.content}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right – Form */}
          <div className="bg-card rounded-3xl p-6 md:p-8 shadow-2xl border border-border/50 space-y-6">
            <h3 className="text-2xl font-bold text-foreground">
              Send us a Message
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <Input
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="h-12 rounded-xl"
              />
              <Input
                name="email"
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="h-12 rounded-xl"
              />
            </div>

            <Input
              name="phone"
              type="tel"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="h-12 rounded-xl"
            />

            <Textarea
              name="message"
              placeholder="How can we help you?"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="resize-none rounded-xl"
            />

        <Button
  onClick={handleSubmit}
  className="w-full h-12 bg-[#E84D3D] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 transition"
>
  <Send className="w-4 h-4 mr-2" />
  Send Message
</Button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
