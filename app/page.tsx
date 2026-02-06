import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-16">
        <h1 className="text-xl font-bold">Chan.dev</h1>
        <ul className="hidden md:flex gap-8 text-sm text-gray-300">
          <li className="hover:text-white cursor-pointer">About</li>
          <li className="hover:text-white cursor-pointer">Projects</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-20 gap-10">
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I’m <span className="text-blue-500">Chan</span>
          </h2>
          <p className="mt-4 text-gray-400">
            A passionate Full-Stack Developer building modern web and mobile
            applications.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium hover:bg-blue-700 transition">
              View Projects
            </button>
            <button className="rounded-lg border border-gray-600 px-6 py-3 text-sm hover:border-white transition">
              Contact Me
            </button>
          </div>
        </div>

        {/* Profile Image */}
        <div className="relative w-40 h-40 md:w-56 md:h-56">
          <Image
            src="/profile.JPG"
            alt="Chan profile"
            fill
            className="rounded-full object-cover"
            priority
          />
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 md:px-16 py-16">
        <h3 className="text-2xl font-semibold mb-8 text-center">
          Skills
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 text-center">
          {["React", "Next.js", "TypeScript", "Tailwind", "Node.js"].map(
            (skill) => (
              <div
                key={skill}
                className="rounded-xl border border-gray-800 p-4 hover:border-blue-500 transition"
              >
                {skill}
              </div>
            )
          )}
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 md:px-16 py-16 bg-gray-900">
        <h3 className="text-2xl font-semibold mb-8 text-center">
          Projects
        </h3>
        <div className="grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((project) => (
            <div
              key={project}
              className="rounded-xl border border-gray-800 p-6 hover:border-blue-500 transition"
            >
              <h4 className="font-semibold mb-2">Project {project}</h4>
              <p className="text-sm text-gray-400">
                Short description of the project goes here.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="px-6 md:px-16 py-20 text-center">
        <h3 className="text-2xl font-semibold mb-4">
          Let’s work together
        </h3>
        <p className="text-gray-400 mb-6">
          Have a project in mind? Feel free to reach out.
        </p>
        <button className="rounded-lg bg-blue-600 px-8 py-3 text-sm font-medium hover:bg-blue-700 transition">
          Get in Touch
        </button>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Chan. All rights reserved.
      </footer>
    </main>
  );
}
