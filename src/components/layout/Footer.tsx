import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Youtube, Linkedin, Twitter, MapPin, Mail, Phone } from "lucide-react";

const topServices = [
  "E-Commerce Website",
  "Business Website",
  "Server Side Tracking",
  "Facebook Ads",
  "Google Ads",
];

const quickLinks = [
  "About Us",
  "Team",
  "Blog",
  "Contact Us",
  "Terms & Conditions",
  "Privacy Policy",
];

const locations = [
  { title: "Texas Office:", address: "3400 Silverstone Dr # 110, Plano, TX 75023" },
  { title: "New York Office:", address: "2530 Morgan Avenue, Bronx, NY 10469" },
  { title: "Bangladesh Office:", address: "40/5 Abdul Hadi Lane, Bangshal, Dhaka 1100" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-secondary text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-10 right-1/4 h-40 w-40 rounded-full bg-primary/5 blur-[90px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 pt-10 pb-4 md:px-10 md:pt-12 md:pb-4">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="font-display text-3xl">
              Ele<span className="text-primary">g</span>ant
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">
              A luxury Bangladeshi fashion house crafting heirloom-quality clothing
              for the modern wardrobe. Hand-finished in Dhaka.
            </p>

            <ul className="mt-7 space-y-3.5 text-sm text-white/70">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                +8801337018777
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary" />
                hello@digitalwebars.com
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Youtube, label: "YouTube" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-secondary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Top Services */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-primary">Top Services</h4>
            <ul className="space-y-3">
              {topServices.map((s) => (
                <li key={s}>
                  <a href="#" className="text-sm text-white/80 transition-colors hover:text-primary">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-primary">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-white/80 transition-colors hover:text-primary">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-primary">Locations</h4>
            <ul className="space-y-4 text-sm text-white/80">
              {locations.map((loc) => (
                <li key={loc.title}>
                  <p className="font-semibold text-white">{loc.title}</p>
                  <p className="mt-1 flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{loc.address}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 text-xs text-white/45 flex flex-col gap-1 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Elegant. All rights reserved.</p>
          <p>
            Designed and Developed by{" "}
            <a
              href="https://digitalwebars.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Digital Webars
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
