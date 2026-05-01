"use client";

import { Button } from "@/shared/ui/button";
import { FaArrowRight } from "react-icons/fa";
import Image from "next/image";
export const Community = () => {
  return (
    <section className="py-16 ">
      <div className="max-w-5xl mx-auto px-4">
        <div
          className="
          rounded-2xl 
          bg-gradient-to-r 
          from-brand-500 
          to-brand-600 
          p-6 md:p-8 
          flex flex-col md:flex-row 
          items-center justify-between 
          gap-4
          text-white
          shadow-card
        "
        >
          <div className="text-center md:text-left">
            <h3 className="text-lg md:text-xl font-semibold">
              Connect with the community!
            </h3>
            <p className="text-sm text-white/80">
              Feel free to ask questions, report issues, and meet new people.
            </p>
          </div>

          <Button className="bg-white text-black font-medium py-4 px-6 rounded-full hover:bg-[#6f4df7]  hover:text-brand-50 transition">
            Join the HorizonUI Community <FaArrowRight className="inline ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};
