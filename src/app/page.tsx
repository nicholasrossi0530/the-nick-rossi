import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <header className="flex flex-col items-center justify-center">
        <h1 className="text-6xl font-bold text-center">Nick Rossi</h1>
        <h2 className="text-2xl text-center">Full Stack Software Engineer</h2>
      </header>
      <footer className="flex flex-col items-center justify-center">
        <a href="https://www.linkedin.com/in/nickrossi2/" className="text-2xl">
          LinkedIn
        </a>
        <a href="https://github.com/nicholasrossi0530" className="text-2xl">
          GitHub
        </a>
{/*         <a href="https://twitter.com/dr__rossi" className="text-2xl">
          Twitter
        </a> */}
      </footer>
    </main>
  );
}
