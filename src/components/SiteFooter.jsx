// SiteFooter.jsx
import React, { useState } from "react";
import { SiGoogleplay } from "react-icons/si";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaApple,
  FaArrowUp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import images from "../constants/images";

const SiteFooter = () => {
  const [showModal, setShowModal] = useState(false);

  const companyLinks = [
    { name: "About Us",              href: "/about" },
    { name: "FAQs",                  href: "/#faq" },
    { name: "Careers",               href: "" },
    { name: "Press",                 href: "" },
    { name: "Blog",                  href: "" },
  ];

  const supportLinks = [
    { name: "Help Center",           href: "/contact" },
    { name: "Safety",                href: "" },
    { name: "Home Care Agencies",    href: "/provider" },
    { name: "For Employers",         href: "/provider" },
    { name: "Support a Care Mission",href: "/donation" },
  ];

  const legalLinks = [
    { name: "Terms of Service",                        href: "/terms-of-service" },
    { name: "Privacy & Data Collection Policy",        href: "/privacy-policy" },
    { name: "Community Guidelines",                    href: "/community-guidelines" },
    { name: "Trust & Safety Policy",                   href: "/trust-safety" },
    { name: "Background Check & Verification Policy",  href: "/background-check-policy" },
    { name: "AI & Automated Decision-Making Policy",   href: "/ai-policy" },
    { name: "Arbitration Agreement & Class Action Waiver", href: "/arbitration-agreement" },
  ];

  const socialLinks = [
    { name: "Facebook",  href: "https://www.facebook.com/share/1G1yJeWfFz/?mibextid=wwXIfr", icon: FaFacebookF },
    { name: "Twitter",   href: "https://x.com/tendalyinc",                                    icon: FaXTwitter  },
    { name: "Instagram", href: "https://www.instagram.com/tendalyinc?igsh=MjlhZm5zYm45Y3I5", icon: FaInstagram },
    { name: "LinkedIn",  href: "https://www.linkedin.com/company/tendaly/",                   icon: FaLinkedinIn},
    { name: "YouTube",   href: "https://youtube.com/@TendalyInc",                             icon: FaYoutube   },
  ];

  return (
    <>
      {/* ──────────────── FOOTER ──────────────── */}
      <footer className="bg-[#061422] font-nunito" aria-labelledby="footer-heading">
        <h2 id="footer-heading" className="sr-only">Footer</h2>

        <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24 pb-0">

          {/* ── MAIN GRID ── */}
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 xl:grid-cols-[1.6fr_1fr_1fr_1.4fr] xl:gap-x-10">

            {/* ── Col 1: Brand ── */}
            <div className="space-y-7">
              <img src={images.logo3} alt="Tendaly" className="h-9 w-auto" />

              <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
                Join families who trust Tendaly to care for their loved ones at
                home. Sign up and get notified when the app is ready.
              </p>

              {/* Social Icons */}
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map(({ name, href, icon: Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="h-9 w-9 rounded-full flex items-center justify-center
                               border border-white/15 text-gray-400
                               hover:bg-[#0099ff] hover:border-[#0099ff] hover:text-white
                               transition-all duration-200"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>

              {/* Store Buttons */}
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2.5 bg-white/5 border border-white/10
                             hover:bg-white/10 text-white px-4 py-2.5 rounded-lg transition-all"
                >
                  <FaApple size={19} className="shrink-0" />
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] text-gray-400">Download on</span>
                    <span className="block text-sm font-semibold">App Store</span>
                  </div>
                </button>

                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2.5 bg-[#0099ff]/15 border border-[#0099ff]/25
                             hover:bg-[#0099ff]/25 text-white px-4 py-2.5 rounded-lg transition-all"
                >
                  <SiGoogleplay size={17} className="shrink-0" />
                  <div className="text-left leading-tight">
                    <span className="block text-[10px] text-gray-400">Get it on</span>
                    <span className="block text-sm font-semibold">Google Play</span>
                  </div>
                </button>
              </div>
            </div>

            {/* ── Col 2: Company ── */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6">
                Company
              </h3>
              <ul className="space-y-4">
                {companyLinks.map(({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Col 3: Support ── */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6">
                Support
              </h3>
              <ul className="space-y-4">
                {supportLinks.map(({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Col 4: Legal & Policies ── */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-6">
                Legal &amp; Policies
              </h3>
              <ul className="space-y-4">
                {legalLinks.map(({ name, href }) => (
                  <li key={name}>
                    <a
                      href={href}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200 leading-snug block"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── BOTTOM BAR ── */}
          <div className="mt-16 border-t border-white/10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 text-center sm:text-left">
              © 2025 Tendaly, Inc. All rights reserved.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <a href="/terms-of-service"  className="text-sm text-gray-500 hover:text-white transition-colors">Terms</a>
              <a href="/privacy-policy"    className="text-sm text-gray-500 hover:text-white transition-colors">Privacy</a>
              <a href="/contact"           className="text-sm text-gray-500 hover:text-white transition-colors">Contact</a>
              <a href="mailto:support@tendaly.com" className="text-sm text-gray-500 hover:text-white transition-colors">
                support@tendaly.com
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* ── BACK TO TOP ── */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-40 h-11 w-11 rounded-full bg-[#0099ff]
                   text-white shadow-lg hover:bg-[#0b5aad] transition-all flex items-center justify-center"
        aria-label="Scroll to top"
      >
        <FaArrowUp size={16} />
      </button>

      {/* ── MODAL ── */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-white max-w-sm w-full rounded-xl p-6 shadow-xl mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-gray-800 mb-3">Coming Soon</h2>
            <p className="text-gray-600 mb-6">
              Our application is currently in development and will be launching soon. Be the
              first to know — join our waitlist now!
            </p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 rounded-md text-gray-700 hover:bg-gray-100"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
              <a
                href="/waitlist"
                className="bg-[#0099FF] text-white px-4 py-2 rounded-md hover:bg-[#0B5AAD] transition-colors"
              >
                Join Waitlist
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SiteFooter;
