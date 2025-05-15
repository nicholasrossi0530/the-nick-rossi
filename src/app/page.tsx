"use client";

import Image from "next/image";
import {
  EnvelopeIcon,
  ChevronDoubleDownIcon,
} from "@heroicons/react/24/outline";
import { useRef } from "react";

function Projects() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-center">Projects</h1>
      <div className="flex flex-col items-center justify-center w-full max-w-2xl">
        <div className="flex flex-col items-center justify-center w-full my-4 p-4 border rounded-xl">
          <h2 className="text-2xl font-bold">Kingdom of Crowns</h2>
          <p className="text-center">
            A dashboard that displays all owners and complete sets of the Crowns
            NFT project. This provided a simple interface for fans of the
            project, and the owner of the project to track progress
          </p>
          <a
            href="https://www.kingdomofcrowns.xyz/"
            target="_blank"
            className="text-center w-full my-2 p-2 border rounded-xl"
          >
            https://www.kingdomofcrowns.xyz/
          </a>
        </div>
        <div className="flex flex-col items-center justify-center w-full my-4 p-4 border rounded-xl">
          <h2 className="text-2xl font-bold">Sam Rossi Music</h2>
          <p className="text-center">
            A landing page for the up-and-coming music artist, Sam Rossi.
          </p>
          <a
            href="https://www.samrossimusic.com/"
            target="_blank"
            className="text-center w-full my-2 p-2 border rounded-xl"
          >
            https://www.samrossimusic.com/
          </a>
        </div>
        <div className="flex flex-col items-center justify-center w-full my-4 p-4 border rounded-xl">
          <h2 className="text-2xl font-bold">Broadway Pizzeria</h2>
          <p className="text-center">
            Restaurant site for local business in Las Vegas
          </p>
          <a
            href="https://www.broadwaypizzerialv.com/"
            target="_blank"
            className="text-center w-full my-2 p-2 border rounded-xl"
          >
            https://www.broadwaypizzerialv.com/
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const scrollRef = useRef(null);

  const scrollTo = () => {
    if (!scrollRef.current) return;
    (scrollRef.current as any).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <main className="flex min-h-screen flex-col items-center justify-between p-24">
        <header className="flex flex-col items-center justify-center">
          <h1 className="text-6xl font-bold text-center">Nick Rossi</h1>
          <h2 className="text-2xl text-center">Full Stack Software Engineer</h2>
        </header>
        <footer className="flex flex-col items-center justify-center w-full max-w-md">
          <a
            href="mailto:nrossi0530@gmail.com"
            className="text-center w-full my-2 border p-2 rounded-xl text-2xl"
          >
            Email
            <br />
            <span className="text-sm">nrossi0530@gmail.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/nickrossi2/"
            className="text-center w-full my-2 border p-2 rounded-xl text-2xl"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/nicholasrossi0530"
            className="text-center  w-full my-2 border p-2 rounded-xl text-2xl"
          >
            GitHub
          </a>
          <a
            onClick={scrollTo}
            className="text-center w-full my-2 p-2 border rounded-xl text-2xl flex flex-col items-center cursor-pointer"
          >
            Projects
            <ChevronDoubleDownIcon className="mt-2 animate-bounce h-6 w-6 text-cream-white" />
          </a>
        </footer>
      </main>
      <section ref={scrollRef}>
        <Projects />
      </section>
    </>
  );
}
