"use client";

import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
const stats = [
  {
    icon: "/images/icons/github.png",
    value: "4,150+",
    label: "TOTAL STARS ON GITHUB",
    action: "Github repos",
  },
  {
    icon: "/images/icons/figma.png",
    value: "44,000+",
    label: "FIGMA DUPLICATES",
    action: "Horizon for Figma",
  },
  {
    icon: "/images/icons/discord.png",
    value: "970+",
    label: "DISCORD MEMBERS",
    action: "Join our community",
  },
  {
    icon: "/images/icons/producthunt.png",
    value: "#3 🏆",
    label: "ON PRODUCT HUNT",
    action: "#3 Product of the Day",
  },
];

export const NumbersSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl">
            <p className="text-xs tracking-widest text-brand-500 mb-3">
              HORIZON UI IN NUMBERS
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-navy-800 leading-tight">
              Expand your horizons <br />
              with Horizon UI!
            </h2>

            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              A useful react admin template that perfectly combines the UI with
              UX. The diversity of screens helps the user reduce many workdays.
              For sure, you can broaden your web design horizons with Horizon!
            </p>
            <div className="flex items-center gap-3 mt-6">
              <Image
                src="/images/icons/avatar.png"
                alt="author"
                width={40}
                height={40}
                className="rounded-full"
              />

              <div>
                <p className="text-sm font-medium text-navy-800">
                  Elisa Paduraru
                </p>
                <p className="text-xs text-gray-500">
                  Chief Design Officer at Creative Tim
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {stats.map((item, i) => (
              <div
                key={i}
                className="
                  flex items-center justify-between
                  bg-white
                  border border-gray-200
                  rounded-2xl
                  px-5 py-4
                  shadow-sm
                  hover:shadow-card
                  transition
                "
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-500/10 flex items-center justify-center">
                    <Image src={item.icon} alt="icon" width={30} height={18} />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-navy-800">
                      {item.value}
                    </p>
                    <p className="text-xs text-gray-500">{item.label}</p>
                  </div>
                </div>

                <button className="text-xs text-gray-500 border border-gray-200 px-6 py-4 rounded-full hover:bg-gray-100 transition">
                  {item.action} <FaArrowRight className="inline ml-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
