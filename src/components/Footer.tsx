import { CreditCard, Shield, Truck, RefreshCcw, Phone, Mail, MapPin } from "lucide-react";

interface IconProps {
  style?: React.CSSProperties;
  className?: string;
}

const FacebookIcon = ({ style, className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" style={style} className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const TwitterIcon = ({ style, className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" style={style} className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = ({ style, className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" style={style} className={className}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const YoutubeIcon = ({ style, className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15" style={style} className={className}>
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

export default function Footer() {
  const links = {
    "Customer Care": ["Help Center", "How to Buy", "Returns & Refunds", "Contact Us", "FAQs"],
    "Femart": ["About Us", "Careers", "Femart Blog", "Flash Sale", "Seller Center"],
    "Payment": ["Cash on Delivery", "bKash", "Nagad", "Rocket", "Credit/Debit Card"],
  };

  const socials = [
    { Icon: FacebookIcon, label: "Facebook", color: "#1877f2" },
    { Icon: TwitterIcon, label: "Twitter", color: "#1da1f2" },
    { Icon: InstagramIcon, label: "Instagram", color: "#e1306c" },
    { Icon: YoutubeIcon, label: "YouTube", color: "#ff0000" },
  ];

  return (
    <footer className="footer mt-6">
      {/* Features strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Truck, title: "Free Shipping", desc: "On orders over ৳999", color: "#8b5cf6" },
              { icon: RefreshCcw, title: "Easy Returns", desc: "30-day return policy", color: "#10b981" },
              { icon: Shield, title: "Secure Payment", desc: "100% protected", color: "#6366f1" },
              { icon: CreditCard, title: "Multiple Payments", desc: "bKash, Nagad & more", color: "#ec4899" },
            ].map((f) => (
              <div key={f.title} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: `${f.color}22` }}>
                  <f.icon size={18} style={{ color: f.color }} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{f.title}</p>
                  <p className="text-gray-400 text-xs">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-600/30">
                <span className="text-white font-black text-xl leading-none">F</span>
              </div>
              <span className="text-white font-black text-2xl tracking-tight">femart</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Bangladesh's trusted online marketplace. Shop from thousands of products with guaranteed quality and fast delivery nationwide.
            </p>
            {/* Contact */}
            <div className="flex flex-col gap-2 text-xs text-gray-400">
              <span className="flex items-center gap-2"><Phone size={13} className="text-purple-400" /> 16447 (Customer Care)</span>
              <span className="flex items-center gap-2"><Mail size={13} className="text-purple-400" /> support@femart.com.bd</span>
              <span className="flex items-center gap-2"><MapPin size={13} className="text-purple-400" /> Dhaka, Bangladesh</span>
            </div>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:scale-110 transition-transform"
                  style={{ background: `${s.color}22` }}
                  title={s.label}
                >
                  <s.Icon style={{ color: s.color }} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm mb-4">{title}</h4>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-xs hover:text-purple-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-500">
          <p>© 2026 Femart. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
