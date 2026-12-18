"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, Mail, Wrench, ChevronUp, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import { usePathname } from "next/navigation";

const contactItems = [
  {
    href: "https://wa.me/13139953255",
    ariaLabel: "Chat on WhatsApp",
    Icon: FaWhatsapp,
    text: "WhatsApp",
    external: true,
  },
  {
    href: "tel:13139313070",
    ariaLabel: "Call Desert In Alaska at 313-931-3070",
    Icon: Phone,
    text: "Call",
  },
  {
    href: "mailto:desertinalaska@outlook.com",
    ariaLabel: "Email Desert In Alaska",
    Icon: Mail,
    text: "Email",
  },
];

const serviceLinks = [
  {
    name: "All Services",
    href: "/services",
  },
  {
    name: "Fire Suppression",
    href: "/services/commercial-fire-suppression-detroit",
  },
  {
    name: "HVAC Installation & Repair",
    href: "/services/commercial-hvac-detroit",
  },
  {
    name: "Kitchen Exhaust",
    href: "/services/kitchen-exhaust-systems-detroit",
  },
  {
    name: "Gas Piping",
    href: "/services/gas-piping-detroit",
  },
  {
    name: "Dry Chemical Systems",
    href: "/services/industrial-dry-chemical-fire-suppression-detroit",
  },
];

const ContactBarTwo: React.FC = () => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close drop-up on route change
  useEffect(() => {
    setServicesOpen(false);
  }, [pathname]);

  // Close drop-up on outside click or Escape key
  useEffect(() => {
    if (!servicesOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [servicesOpen]);

  return (
    <div ref={containerRef} className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      {/* Services Drop-Up Menu */}
      {servicesOpen && (
        <div
          id="mobile-services-dropup"
          role="menu"
          aria-label="Services menu"
          className="mx-3 mb-2 overflow-hidden rounded-xl border border-sky-300 bg-sky-200 text-slate-900 shadow-xl"
        >
          <div className="border-b border-sky-300 bg-sky-300/70 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-sky-950">
            Our Services
          </div>
          <ul className="divide-y divide-sky-300/80">
            {serviceLinks.map((service) => {
              const active = pathname === service.href;
              return (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-sky-300 text-sky-950"
                        : "text-slate-900 hover:bg-sky-300/60"
                    }`}
                  >
                    <span>{service.name}</span>
                    <ArrowUpRight size={16} className="text-sky-900" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Mobile Bottom Bar */}
      <nav
        role="navigation"
        aria-label="Quick contact and services"
        className="grid grid-cols-4 divide-x divide-sky-300 border-t border-sky-300 bg-sky-200 text-slate-900 text-center shadow-[0_-4px_16px_rgba(15,23,42,0.14)]"
      >
        <button
          type="button"
          aria-expanded={servicesOpen}
          aria-controls="mobile-services-dropup"
          aria-label="Toggle services menu"
          onClick={() => setServicesOpen((prev) => !prev)}
          className={`flex flex-col items-center justify-center py-3 transition-colors font-inter focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-700 ${
            servicesOpen
              ? "bg-sky-300 text-sky-950"
              : "hover:bg-sky-300/60 text-slate-900"
          }`}
        >
          <span className={`relative flex items-center ${servicesOpen ? "text-sky-950" : "text-sky-900"}`}>
            <Wrench size={22} aria-hidden="true" />
            <ChevronUp
              size={14}
              aria-hidden="true"
              className={`ml-0.5 transition-transform duration-200 ${
                servicesOpen ? "rotate-180" : ""
              }`}
            />
          </span>
          <span className="text-xs font-semibold mt-1">Services</span>
        </button>

        {contactItems.map(({ href, ariaLabel, Icon, text, external }, index) => (
          <Link
            key={index}
            href={href}
            aria-label={ariaLabel}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="flex flex-col items-center justify-center py-3 hover:bg-sky-300/60 text-slate-900 transition-colors font-inter focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-700"
          >
            <Icon size={22} aria-hidden="true" className="text-sky-900" />
            <span className="text-xs font-semibold mt-1">{text}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default ContactBarTwo;
