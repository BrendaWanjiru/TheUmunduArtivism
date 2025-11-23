"use client";

import dynamic from "next/dynamic";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MissionVision from "../components/MissionVision";
import Action from "../components/Action";
import Impact from "../components/Impact";
import TalentSearch from "../components/TalentSearch";
import Partners from "../components/Partners";
import BlogPreview from "../components/BlogPreview";
import MediaSection from "../components/MediaSection";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import About from "@/components/About";
import ContactPreview from "@/components/ContactPreview";

// Dynamically import client-only components
const CoreValues = dynamic(() => import("@/components/CoreValues"), { ssr: false });
const FoundingBoard = dynamic(() => import("@/components/FoundingBoard"), { ssr: false });

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <MissionVision />
      <Action />
      <Impact />
      <CoreValues /> {/* Client-only */}
      <FoundingBoard /> {/* Client-only */}
      <TalentSearch />
      <Partners />
      <BlogPreview />
      <MediaSection />
      <CTA />
      <ContactPreview /> 
      <Footer />
    </main>
  );
}
