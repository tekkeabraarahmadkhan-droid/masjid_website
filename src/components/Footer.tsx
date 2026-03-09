import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-narrow section-padding !py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Masjid-e-Hasan Logo" className="h-8 w-8 object-contain" />
              <span className="font-heading text-xl font-bold">Masjid-e-Hasan</span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Center for Qur'an, Education and Character Building. Serving the community of Balanagar with Islamic and modern education.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { to: "/hifz-program", label: "Hifz Program" },
                { to: "/aicu-program", label: "AICU Academic Pathway" },
                { to: "/intermediate-program", label: "Intermediate Program" },
                { to: "/admissions", label: "Admissions" },
                { to: "/prayer-times", label: "Prayer Times" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm opacity-80">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>Balanagar, Hyderabad, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 XXXXX XXXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>info@masjidehasan.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm opacity-60">
          © {new Date().getFullYear()} Masjid-e-Hasan Balanagar. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
