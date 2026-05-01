"use client";

import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
type Item = {
  title: string;
  desc: string;
  image: string;
  icon: string;
};

const items: Item[] = [
  {
    title: "Horizon UI PRO",
    desc: "PRO version of Admin template",
    image: "/images/icons/ecosystem1.png",
    icon: "/images/icons/bolt.png",
  },
  {
    title: "Horizon UI Boilerplate",
    desc: "Full-stack NextJS boilerplate",
    image: "/images/icons/ecosystem2.png",
    icon: "/images/icons/bolt1.png",
  },
  {
    title: "Horizon AI Template",
    desc: "ChatGPT React/NextJS template",
    image: "/images/icons/ecosystem3.png",
    icon: "/images/icons/bolt2.png",
  },
  {
    title: "Horizon UI Corporate",
    desc: "Corporate version of Horizon UI",
    image: "/images/icons/ecosystem4.png",
    icon: "/images/icons/bolt3.png",
  },
  {
    title: "Horizon AI Shadcn UI PRO",
    desc: "Shadcn UI Boilerplate PRO",
    image: "/images/icons/ecosystem5.png",
    icon: "/images/icons/bolt4.png",
  },
  {
    title: "Horizon AI Shadcn UI",
    desc: "Shadcn UI NextJS Boilerplate",
    image: "/images/icons/ecosystem6.png",
    icon: "/images/icons/bolt5.png",
  },
  {
    title: "Horizon UI Landing Kit",
    desc: "Tailwind CSS Landing sections",
    image: "/images/icons/ecosystem7.png",
    icon: "/images/icons/bolt6.png",
  },
  {
    title: "Horizon App Generator",
    desc: "ReactJS Web App Generator",
    image: "/images/icons/ecosystem8.png",
    icon: "/images/icons/bolt6.png",
  },
];

export const Ecosystem = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50/50 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest text-brand-500 mb-3">
            HORIZON UI ECOSYSTEM
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-800">
            Explore the entire <br />
            Ecosystem of Horizon UI
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Dive into the universe of Front-end & UI tools and discover all
            tools based on Horizon UI that are ready to help you!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-card transition"
            >
              <div className="overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={500}
                  height={300}
                  className="w-full h-auto group-hover:scale-105 transition duration-500"
                />
              </div>

              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-500/10 flex items-center justify-center">
                    <Image src={item.icon} alt="icon" width={16} height={16} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-navy-800">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>

                <div className="text-gray-400 group-hover:text-brand-500 transition">
                  <FaArrowRight className="inline ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
