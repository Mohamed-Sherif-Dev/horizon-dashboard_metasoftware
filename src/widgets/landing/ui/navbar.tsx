"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/shared/ui/container";
import { Button } from "@/shared/ui/button";
import { FaArrowRight } from "react-icons/fa";

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md ">
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold">
            H
          </div>
          <span className="text-3xl font-semibold text-navy-800">HorizonUI</span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-gray-600">
          <Link href="#">Components</Link>
          <Link href="#">Documentation</Link>
          <Link href="#">PRO Version</Link>
          <Link href="#">Resources</Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="secondary">⭐ Star 2.9K</Button>
          <button className="py-3 px-5 rounded-full border border-gray-200 hover:bg-gray-100">Download for Free <FaArrowRight className="inline ml-1" /></button>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl">
          ☰
        </button>
      </Container>

      {open && (
        <div className="md:hidden">
          <Container className="pb-4">
            <div className="bg-white rounded-2xl shadow-card p-4 flex flex-col gap-4">
              <Link href="#">Components</Link>
              <Link href="#">Documentation</Link>
              <Link href="#">PRO Version</Link>
              <Link href="#">Resources</Link>
              <Button className="mt-2">Download</Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
};
