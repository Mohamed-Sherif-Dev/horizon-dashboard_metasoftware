"use client";

const footerLinks = {
  "Help & Support": ["Documentation", "Contact Us", "Support"],
  "Social Media": ["Github", "Twitter", "Instagram", "Facebook"],
  "Legal Resources": [
    "Terms & Conditions",
    "Privacy Policy",
    "License",
    "Refund Policy",
  ],
};

export const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-10 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-lg font-bold text-navy-800 mb-3">Horizon UI</h2>

            <p className="text-sm text-gray-500 mb-4 max-w-sm">
              Get started with the trendiest open-source admin template for
              Chakra UI, React, NextJS, and Tailwind CSS.
            </p>

            <span className="text-xs text-orange-500 border px-2 py-1 rounded">
              #3 Product of the Day
            </span>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold text-navy-800 mb-3">
                {title}
              </h4>

              <ul className="space-y-2">
                {links.map((link) => (
                  <li
                    key={link}
                    className="text-sm text-gray-500 hover:text-brand-500 cursor-pointer"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};
