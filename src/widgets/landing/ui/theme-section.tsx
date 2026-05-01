"use client";

import Image from "next/image";
import { Button } from "@/shared/ui/button";
import { FaArrowRight } from "react-icons/fa";
export const ThemeSection = () => {
  return (
    <section className="py-24 bg-gray-400 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="max-w-xl mb-[25rem] z-10">
            <span className="text-xs text-brand-500 tracking-widest">
              THEME STYLES BASED ON YOUR NEEDS
            </span>

            <h2 className="mt-1 text-3xl md:text-4xl font-bold text-navy-800 leading-tight">
              Choose your theme <br />
              style you like the most
            </h2>

            <p className="mt-4 text-gray-500">
              Make your project the way you like it by choosing your favorite
              theme mode, sidebar state, and so on.
            </p>

            <div className="mt-6 flex gap-4 flex-wrap">
              <Button className="flex items-center justify-center gap-5">Get started with PRO  <FaArrowRight /></Button>
              <button className="text-gray-600 text-sm border border-gray-200 px-6 py-4 rounded-full hover:bg-gray-100 transition">
                Try it on live preview
              </button>
            </div>
          </div>

          <div className="relative flex justify-end">
            <div className="w-full max-w-md rounded-2xl shadow-card">
              <Image
                src="/images/icons/theme-top.png"
                alt="Configurator"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
        <div
          className="
          hidden lg:block
          absolute
          left-0
          bottom-[-40px]
          w-[300px]
          rounded-2xl
          shadow-card
        "
        >
          <Image
            src="/images/icons/theme-bottom.png"
            alt="Color Presets"
            width={300}
            height={300}
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};
