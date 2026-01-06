import { Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import logoImage from "@/assets/elettil-hospital.png";

const Footer = () => {
  return (
    <footer className="bg-[#6d7781] text-white">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Hospital Info */}
          <div>
            <div className="mb-4">
              <div className="h-23 w-20 rounded-lg flex items-center justify-center overflow-hidden">
                <img 
                  src={logoImage} 
                  alt="EH Logo" 
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-white/70 mb-4">
              Providing exceptional healthcare services with compassion and excellence.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/elettilhospital/" 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E84D3D] transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.instagram.com/eh_eye_hospital/?igsh=MWR3N2dseTl4aHJlbQ%3D%3D#" 
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E84D3D] transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Pages</h3>
           <ul className="space-y-2 text-sm text-white/70">
  <li>
    <a href="#home" className="hover:text-white transition">
      Home
    </a>
  </li>
  <li>
    <a href="#about" className="hover:text-white transition">
      About
    </a>
  </li>
  <li>
    <a href="#services" className="hover:text-white transition">
      Services
    </a>
  </li>
  <li>
    <a href="#facilities" className="hover:text-white transition">
      Facilities
    </a>
  </li>
  <li>
    <a href="#testimonials" className="hover:text-white transition">
      Testimonials
    </a>
  </li>
  <li>
    <a href="#contact" className="hover:text-white transition">
      Contact
    </a>
  </li>
</ul>

          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-[#e4e3e3] flex-shrink-0 mt-0.5" />
                <span>43/A, Elettil Vattoli, Kizhakkoth, Koduvally 673572</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-[#d4d3d3] flex-shrink-0" />
                <span>8075160061</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-[#dddddd] flex-shrink-0" />
                <span>elettilhospital@gmail.com</span>
              </li>
             
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/60">
          <p>
            &copy; {new Date().getFullYear()} Designed and developed by{" "}
            <a
              href="https://share.google/kG9i46KNtSIhMD8xr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0a0a0a] hover:underline hover:text-[#e3e1e1] transition-colors"
            >
              Aione Spark TechHive LLP
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;