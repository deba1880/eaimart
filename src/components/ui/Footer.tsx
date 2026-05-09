import Link from "next/link";
import { GraduationCap, Share2, Rss, Globe, ExternalLink } from "lucide-react";

const links = {
  Courses: [
    { label: "Technology", href: "/courses?category=technology" },
    { label: "Marketing", href: "/courses?category=marketing" },
    { label: "Business", href: "/courses?category=business" },
    { label: "Mechanical", href: "/courses?category=mechanical" },
    { label: "Electrical", href: "/courses?category=electrical" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Support: [
    { label: "Help Center", href: "/help" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

const socials = [
  { Icon: Share2, href: "#", label: "Twitter/X" },
  { Icon: Globe, href: "#", label: "LinkedIn" },
  { Icon: Rss, href: "#", label: "YouTube" },
  { Icon: ExternalLink, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-gradient flex items-center justify-center">
                <GraduationCap size={18} className="text-white" />
              </div>
              <span className="font-bold text-white text-lg">
                eAI<span className="gradient-text">Academy</span>
              </span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Empowering professionals with cutting-edge skills across technology, business, and engineering domains.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg glass glass-hover flex items-center justify-center text-white/50 hover:text-white transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <p className="text-xs font-semibold uppercase tracking-widest text-white/30 mb-4">{group}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-white/50 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">© {new Date().getFullYear()} eAI Academy. All rights reserved.</p>
          <p className="text-xs text-white/25">Made with ♥ for lifelong learners</p>
        </div>
      </div>
    </footer>
  );
}
