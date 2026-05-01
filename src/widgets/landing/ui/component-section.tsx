"use client";

import Image from "next/image";
import { Button } from "@/shared/ui/button";

export const ComponentsSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1">
            <Image
              src="/images/icons/components-preview.png"
              alt="Components Preview"
              width={700}
              height={400}
              className="w-full h-auto rounded-2xl shadow-card object-contain"
            />
          </div>
          <div className="flex-1 max-w-xl">
            <p className="text-xs tracking-widest text-brand-500 mb-3">
              BIG HIGH-QUALITY PACK OF ELEMENTS
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy-800 leading-tight mb-4">
              Huge pack of top notch <br />
              React components
            </h2>

            <p className="text-gray-500 mb-6">
              Horizon UI comes with over 70+ dark/light frontend individual
              elements, like buttons, inputs, navbars, nav tabs, cards, or
              alerts, all part of our react admin template free download
              collection.
            </p>

            <Button>View all Components →</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
