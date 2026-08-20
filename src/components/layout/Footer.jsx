import React from "react";
import { Leaf, Send } from "lucide-react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import Container from "./Container";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    "Quick Links": [
      "Home",
      "Features",
      "Solutions",
      "About Us",
      "Pricing",
      "Contact",
    ],
    Solutions: [
      "Energy Management",
      "Waste Management",
      "Water Management",
      "ESG Reporting",
      "Supply Chain",
    ],
    Resources: [
      "Blog",
      "Case Studies",
      "Help Center",
      "Privacy Policy",
      "Terms of Service",
    ],
  };

  const socialIcons = [
    { Icon: FaFacebookF, href: "#" },
    { Icon: FaTwitter, href: "#" },
    { Icon: FaLinkedinIn, href: "#" },
    { Icon: FaInstagram, href: "#" },
  ];

  return (
    <footer className="bg-surface-light dark:bg-surface-dark pt-20 pb-10 border-t border-border-light dark:border-border-dark">
      <Container>
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-primary-light dark:bg-primary-dark p-2 rounded-lg">
                <Leaf className="text-white" size={20} />
              </div>

              <div className="flex flex-col leading-tight">
                <span className="text-2xl font-bold text-text-light dark:text-text-dark">
                  EcoSaaS
                </span>
                <span className="text-[8px] font-medium text-primary-light dark:text-primary-dark uppercase tracking-wider">
                  Empowering a Greener Future
                </span>
              </div>
            </div>

            <p className="text-muted-light dark:text-muted-dark mb-8 max-w-sm leading-relaxed">
              EcoSaaS provides smart sustainability solutions to help
              businesses and communities create a greener, healthier planet.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialIcons.map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-border-light dark:border-border-dark text-muted-light dark:text-muted-dark hover:bg-primary-light hover:text-white hover:border-primary-light transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold mb-6 text-text-light dark:text-text-dark">
                {title}
              </h4>

              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-light dark:text-muted-dark hover:text-primary-light dark:hover:text-primary-dark transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h4 className="font-bold mb-6 text-text-light dark:text-text-dark">
              Newsletter
            </h4>

            <p className="text-sm text-muted-light dark:text-muted-dark mb-4">
              Stay updated with our latest news and sustainability tips.
            </p>

            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark text-sm text-text-light dark:text-text-dark outline-none focus:ring-2 focus:ring-primary-light"
              />

              <button
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary-light dark:bg-primary-dark p-2 rounded-md text-white hover:scale-105 transition-transform"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-8 border-t border-border-light dark:border-border-dark flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-light dark:text-muted-dark">
            © {currentYear} EcoSaaS. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <a
              href="#"
              className="text-muted-light dark:text-muted-dark hover:text-primary-light transition-colors"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-muted-light dark:text-muted-dark hover:text-primary-light transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
