"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen font-sans">

      {/* HERO */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <h1 className="text-5xl font-bold mb-4">
          Jasleen Kaur Jaswal
        </h1>

        <p className="text-gray-400 max-w-xl">
          Computer Science undergraduate passionate about Full-Stack
          Development and AI systems.
        </p>

        <div className="flex gap-6 mt-6">
          <Github />
          <Linkedin />
          <Mail />
        </div>
        <a
  href="/resume.pdf"
  download
  className="mt-6 bg-white text-black px-6 py-2 rounded-xl font-semibold"
>
  Download Resume
</a>

      </section>

      {/* SKILLS */}
      <section className="bg-gray-900 py-20 px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          <div className="bg-black p-6 rounded-2xl border border-gray-800">
            <h3 className="font-semibold mb-3">Languages</h3>
            <p className="text-gray-400">
              HTML, Python, JavaScript
            </p>
          </div>

          <div className="bg-black p-6 rounded-2xl border border-gray-800">
            <h3 className="font-semibold mb-3">Frameworks</h3>
            <p className="text-gray-400">
              React, Node.js, Flask
            </p>
          </div>

          <div className="bg-black p-6 rounded-2xl border border-gray-800">
            <h3 className="font-semibold mb-3">Tools</h3>
            <p className="text-gray-400">
              MongoDB, Git
            </p>
          </div>

        </div>
      </section>

      {/* PROJECTS */}
<section className="bg-gray-900 py-20 px-6">
  <h2 className="text-3xl font-bold mb-10 text-center">
    Projects
  </h2>

  


  <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">


    <div className="bg-black p-6 rounded-2xl border border-gray-800">
  <h3 className="text-xl font-semibold mb-3">
    Adaptive Resource Monitoring System
  </h3>
  <p className="text-gray-400 text-sm">
    Developed an adaptive system to monitor CPU and memory usage in multiprogramming environments, collecting real-time metrics and triggering rule-based allocation actions with a visualization dashboard to prevent resource bottlenecks.
  </p>
</div>
    <div className="bg-black p-6 rounded-2xl border border-gray-800">
      <h3 className="text-xl font-semibold mb-3">
        Music Collaboration Website
      </h3>
      <p className="text-gray-400 text-sm">
        Platform for artists to connect, chat, and collaborate
        on music projects with file sharing.
      </p>
    </div>

    <div className="bg-black p-6 rounded-2xl border border-gray-800">
      <h3 className="text-xl font-semibold mb-3">
        Face Verification System
      </h3>
      <p className="text-gray-400 text-sm">
        Built using Siamese Neural Networks and FaceNet
        achieving 90% accuracy.
      </p>
    </div>

  </div>
</section>

      {/* EDUCATION */}
<section className="py-20 px-6 text-center">
  <h2 className="text-3xl font-bold mb-6">
    Education
  </h2>

  <p className="text-gray-400">
    B.Tech CSE — Lovely Professional University
    <br />
    CGPA: 7.15 (2023 – Present)
  </p>
</section>


{/* CERTIFICATES */}
<section className="bg-gray-900 py-20 px-6">
  <h2 className="text-3xl font-bold mb-10 text-center">
    Certificates
  </h2>

  <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

    {/* Networking */}
    <div className="bg-black p-4 rounded-2xl border border-gray-800">
      <img
        src="/certificates/networking.jpg"
        alt="Networking Certificate"
        className="rounded-xl"
      />
      <p className="text-gray-400 text-sm mt-3 text-center">
        Computer Networking — Coursera
      </p>
    </div>

    {/* Computational Theory */}
    <div className="bg-black p-4 rounded-2xl border border-gray-800">
      <img
        src="/certificates/computational theory.jpg"
        alt="Computational Theory Certificate"
        className="rounded-xl"
      />
      <p className="text-gray-400 text-sm mt-3 text-center">
        Computational Theory — Infosys
      </p>
    </div>

    {/* Ethical Hacking */}
    <div className="bg-black p-4 rounded-2xl border border-gray-800">
      <img
        src="/certificates/Ethical Hacking.jpg"
        alt="Ethical Hacking Certificate"
        className="rounded-xl"
      />
      <p className="text-gray-400 text-sm mt-3 text-center">
        Ethical Hacking — NPTEL
      </p>
    </div>

  </div>
</section>




      {/* CONTACT */}
<section className="py-20 px-6 text-center">
  <h2 className="text-3xl font-bold mb-10">
    Contact Me
  </h2>

  <div className="space-y-4 text-gray-400">

    <p>
      📧 Email:{" "}
      <a
        href="mailto:jaswaljasleenkaur@gmail.com"
        className="text-white underline"
      >
        jaswaljasleenkaur@gmail.com
      </a>
    </p>

    <p>
      💼 LinkedIn:{" "}
      <a
        href="https://linkedin.com/in/jasleenkaurjaswal"
        target="_blank"
        className="text-white underline"
      >
        linkedin.com/in/jasleenkaurjaswal
      </a>
    </p>

    <p>
      💻 GitHub:{" "}
      <a
        href="https://github.com/JasleenKaur1205"
        target="_blank"
        className="text-white underline"
      >
        github.com/JasleenKaur1205
      </a>
    </p>

    

  </div>
</section>


       </main>
  );
}
