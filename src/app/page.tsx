"use client";

import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiPhp,
  SiLaravel,
  SiFlask,
  SiPostgresql,
  SiMysql,
  SiMariadb,
  SiFirebase,
  SiTailwindcss,
  SiSass,
  SiHtml5,
  SiCss3,
  SiPrimeng,
  SiAndroid,
  SiIonic,
  SiGit,
  SiPostman,
  SiFigma,
  SiUnity,
  SiGithub,
} from "react-icons/si";
import { DiMsqlServer } from "react-icons/di";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import { FaJava } from "react-icons/fa6";

type TechCategory = {
  title: string;
  items: { name: string; icon: React.ElementType; color: string }[];
};

type Certification = {
  name: string;
  year: string;
};

const techCategories: TechCategory[] = [
  {
    title: "Programming Languages",
    items: [
      { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
      { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
      { name: "Python", icon: SiPython, color: "text-blue-400" },
      { name: "Java", icon: FaJava, color: "text-red-500" },
      { name: "C#", icon: TbBrandCSharp, color: "text-purple-500" },
      { name: "PHP", icon: SiPhp, color: "text-indigo-400" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: SiReact, color: "text-blue-400" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
      { name: "Angular", icon: SiAngular, color: "text-red-500" },
      { name: "PrimeNG", icon: SiPrimeng, color: "text-blue-400" },
      { name: "HTML5", icon: SiHtml5, color: "text-orange-500" },
      { name: "CSS3", icon: SiCss3, color: "text-blue-500" },
      { name: "Sass", icon: SiSass, color: "text-pink-500" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-400" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
      { name: "Flask", icon: SiFlask, color: "text-gray-300" },
      { name: "Laravel", icon: SiLaravel, color: "text-red-500" },
    ],
  },
  {
    title: "Mobile",
    items: [
      { name: "Android", icon: SiAndroid, color: "text-green-400" },
      { name: "Ionic", icon: SiIonic, color: "text-blue-400" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MySQL", icon: SiMysql, color: "text-blue-500" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "text-sky-400" },
      { name: "SQL Server", icon: DiMsqlServer, color: "text-red-500" },
      { name: "MariaDB", icon: SiMariadb, color: "text-blue-400" },
      { name: "Firebase", icon: SiFirebase, color: "text-yellow-400" },
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      { name: "Git", icon: SiGit, color: "text-red-500" },
      { name: "Postman", icon: SiPostman, color: "text-orange-500" },
      { name: "Figma", icon: SiFigma, color: "text-purple-400" },
      { name: "Unity", icon: SiUnity, color: "text-gray-300" },
      { name: "GitHub", icon: SiGithub, color: "text-gray-300" },
    ],
  },
];

const certifications: Certification[] = [
  { name: "SAP Business One (Logistics & Financials)", year: "2022" },
  { name: "Oracle Database Foundations", year: "2022" },
  { name: "Huawei Network Foundations", year: "2023" },
  { name: "Adaptech Web Dev & Data Science", year: "2023" },
  { name: "CMU Mobile App & Python Essentials", year: "2022" },
  { name: "IRM Mobile App Development with React", year: "2022" },
];
export default function Home() {
  return (
    <div className="py-12">
      {/* Header / Hero */}
<section className="mb-12">
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
    <div>
      <h1 className="text-4xl md:text-5xl font-bold">
        Alexander F. Novenario
      </h1>
      <p className="text-gray-400 mt-2">Software Engineer • Philippines</p>
    </div>

    {/* ✅ Replaced buttons */}
    <div className="flex gap-3">
      <a
        href="/Novenario_Alexander_CV_2025.pdf"
        download
        className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-500 transition"
      >
        Download CV
      </a>
      <a
        href="https://www.linkedin.com/in/alexander-novenario-87a3142aa"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-5 py-2 border border-gray-600 rounded-lg text-sm hover:bg-gray-800 transition"
      >
        <FaLinkedin /> LinkedIn
      </a>
      <a
        href="https://github.com/alex-2803"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-5 py-2 border border-gray-600 rounded-lg text-sm hover:bg-gray-800 transition"
      >
        <SiGithub /> GitHub
      </a>
    </div>
  </div>
</section>


      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* LEFT COLUMN */}
        <div className="space-y-8 md:col-span-1">
          {/* About */}
          <div className="p-6 bg-gray-900 rounded-xl">
            <h2 className="text-xl font-bold mb-4">About</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Motivated Developer with hands-on experience in building
              responsive and user-friendly web applications. Open to
              opportunities in both application development and systems-oriented
              roles, with proven adaptability to evolving project needs in Agile
              environments.
            </p>
          </div>

          {/* Tech Stack */}
          <div className="p-6 bg-gray-900 rounded-xl">
            <h2 className="text-xl font-bold mb-4">Tech Stack</h2>
            {techCategories.map((category) => (
              <div key={category.title} className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => {
                    const IconComponent = tech.icon;
                    return (
                      <span
                        key={tech.name}
                        className="flex items-center gap-1 px-2 py-1 bg-gray-800 rounded text-xs text-gray-300"
                      >
                        <IconComponent className={`text-base ${tech.color}`} />
                        {tech.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="p-6 bg-gray-900 rounded-xl">
            <h2 className="text-xl font-bold mb-4">Certifications</h2>
            <ul className="space-y-3">
              {certifications.map((cert) => (
                <li key={cert.name} className="text-sm">
                  <p className="text-gray-200">{cert.name}</p>
                  <p className="text-xs text-gray-500">{cert.year}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-8 md:col-span-2">
          {/* Work Experience */}
          <div className="p-6 bg-gray-900 rounded-xl">
            <h2 className="text-xl font-bold mb-6">Experience</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-200">
                  Associate Software Engineer — Accenture
                </h3>
                <p className="text-xs text-gray-500">
                  Sept 2025 – Present • Manila
                </p>
                <ul className="list-disc list-inside text-sm text-gray-400 mt-2 space-y-1">
                  <li>
                    Served as Application Support Engineer, ensuring stability
                    of critical business systems.
                  </li>
                  <li>
                    Troubleshot and resolved software-related issues,
                    collaborating with cross-functional teams.
                  </li>
                  <li>
                    Conducted root cause analysis for recurring problems and
                    applied fixes or patches.
                  </li>
                  <li>
                    Documented solutions and assisted in testing and quality
                    assurance processes.
                  </li>
                  <li>
                    Applied Functional Test Planning skills to support system
                    reliability and defect tracking.
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-200">
                  System Developer — Geoplan Philippines
                </h3>
                <p className="text-xs text-gray-500">
                  Sept 2024 – Sept 2025 • Sta. Mesa, Manila
                </p>
                <ul className="list-disc list-inside text-sm text-gray-400 mt-2 space-y-1">
                  <li>
                    Designed, developed, and integrated responsive web
                    applications using Angular, PrimeNG, and Tailwind CSS.
                  </li>
                  <li>
                    Built and maintained real-time location tracking systems and
                    employee management platforms.
                  </li>
                  <li>
                    Implemented RESTful API integrations to optimize data flow
                    between frontend and backend.
                  </li>
                  <li>
                    Applied responsive design principles for seamless
                    cross-device user experiences.
                  </li>
                  <li>
                    Worked in Agile teams, delivering iterative solutions and
                    participating in sprint planning.
                  </li>
                  <li>
                    Conducted unit testing, debugging, and peer code reviews to
                    ensure high-quality deliverables.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div className="p-6 bg-gray-900 rounded-xl">
            <h2 className="text-xl font-bold mb-6">Highlighted Projects</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-4 bg-gray-800 rounded-lg">
                <h3 className="font-semibold">
                  Augmented Reality Shoe Fitting App
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Android-based AR app to virtually try on shoes — awarded Best
                  IT Capstone.
                </p>
              </div>
              <div className="p-4 bg-gray-800 rounded-lg">
                <h3 className="font-semibold">
                  Real-Time Location Tracking System
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Angular + PrimeNG web system for tracking registered
                  individuals in real time.
                </p>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="p-6 bg-gray-900 rounded-xl">
            <h2 className="text-xl font-bold mb-4">Education</h2>
            <p className="text-gray-200 text-sm">
              Bachelor of Science in Information Technology
            </p>
            <p className="text-gray-400 text-xs">STI College Caloocan</p>
            <p className="text-xs text-gray-500">2023 – 2024</p>
          </div>

{/* Contact */}
<div className="p-6 bg-gray-900 rounded-xl">
  <h2 className="text-xl font-bold mb-4">Connect</h2>

  {/* Phone + Email */}
  <div className="space-y-3 text-sm text-gray-400">
    <p className="flex items-center gap-2">
      <FaPhone className="text-green-400" /> +63 993 403 9201
    </p>
    <p className="flex items-center gap-2">
      <FaEnvelope className="text-blue-400" /> novenarioalexander@gmail.com
    </p>
  </div>

  {/* Personal Links */}
  <div className="flex gap-3 mt-4 text-xl">
    <a
      href="https://www.facebook.com/alex.novnrio28/"
      className="text-blue-600 hover:text-blue-500"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaFacebook />
    </a>
    <a
      href="https://instagram.com/alex_ndrnov"
      className="text-pink-500 hover:text-pink-400"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaInstagram />
    </a>
  </div>
</div>

        </div>
      </div>
    </div>
  );
}
