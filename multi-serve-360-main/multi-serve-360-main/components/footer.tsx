import Link from "next/link";
import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/lib/seo-metadata";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image
                src="https://res.cloudinary.com/dxrwdxsjr/image/upload/v1762282558/56X56-01_whwee7.webp"
                alt="Multi Serve 360"
                width={48}
                height={48}
              />
              <span className="font-bold text-lg">Multi Serve 360</span>
            </Link>
            <p className="text-background/80 text-sm">
              Your complete business services partner
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link
                  href="#services"
                  className="hover:text-background transition"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  className="hover:text-background transition"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="hover:text-background transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Policies</h3>
            <ul className="space-y-2 text-sm text-background/80">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-background transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-conditions"
                  className="hover:text-background transition"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="hover:text-background transition"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-background/80">
              <div className="flex gap-2">
                <Mail size={16} className="shrink-0 mt-1" />
                <span>{siteConfig.email}</span>
              </div>
              <div className="flex gap-2">
                <Phone size={16} className="shrink-0 mt-1" />
                <span>+91 {siteConfig.phoneNumber}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="text-center text-sm text-background/70">
            <p>&copy; {currentYear} Multi Serve 360. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
