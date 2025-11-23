"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const leadershipTeam = [
  {
    name: "Lynnet Njeru",
    role: "Founder & Executive Director",
    description:
      "Lynnet Njeru is the visionary behind The Umundu Artivism. She provides overall leadership and strategic direction for the organization.",
    keyRoles: [
      "Leads the organization’s vision, strategy, and growth.",
      "Oversees programs, operations, and team coordination.",
      "Represents The Umundu Artivism in partnerships, media, and advocacy spaces.",
      "Guides fundraising, sustainability, and donor relations.",
      "Ensures all activities align with the mission and long-term goals.",
    ],
    image: "/images/lynnet.jpg",
    linkedin: "https://www.linkedin.com/in/lynnet-njeru",
  },
  {
    name: "Brenda Wanjiru",
    role: "Technology & Innovation Lead",
    description:
      "Brenda Wanjiru leads technology and innovation initiatives focused on empowering youth through digital skills and tools.",
    keyRoles: [
      "Oversees the Digital Hub and digital literacy programs.",
      "Integrates technology into artivism and advocacy projects.",
      "Mentors youth in online entrepreneurship and creativity.",
      "Advises on cybersecurity and digital communication.",
      "Promotes access to technology for women and rural youth.",
    ],
    image: "/images/brenda.jpg",
    linkedin: "https://www.linkedin.com/in/brenda-wanjiru",
  },
  {
    name: "Evelyn Mwangi",
    role: "Partnerships & Programs Lead",
    description:
      "Evelyn Mwangi ensures that Umundu’s programs are impactful, collaborative, and community-driven.",
    keyRoles: [
      "Builds and manages partnerships with donors and NGOs.",
      "Leads design and evaluation of community programs.",
      "Strengthens multi-sector collaborations.",
      "Oversees gender equality and social empowerment projects.",
      "Supports sustainability and resource mobilization.",
    ],
    image: "/images/evelyn.jpg",
    linkedin: "https://www.linkedin.com/in/evelyn-mwangi",
  },
];

export default function FoundingBoard() {
  return (
    <section
      id="founding-board"
      className="relative py-32 px-5 md:px-20 overflow-hidden bg-[#F7F0E8]"
    >
      {/* Section Title */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-[#4B2E2E] tracking-wide">
        Leadership
      </h2>

      {/* Cards Container with Chocolate Brown Background */}
      <div className="relative bg-[#7B3F00] py-16 px-5 md:px-10 rounded-3xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {leadershipTeam.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative bg-[#FFF9F0]/90 rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transform hover:-translate-y-3 transition-all duration-500 flex flex-col items-center text-center"
            >
              {/* Artistic Glow Behind Image */}
              <div className="absolute -top-10 w-44 h-44 bg-[#FFD700]/30 rounded-full blur-3xl" />

              {/* Profile Image */}
              <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-[#FFD36E] shadow-lg mb-6">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Name & Role */}
              <h3 className="text-2xl md:text-3xl font-bold text-[#4b2e2e] mb-2 drop-shadow-md">
                {member.name}
              </h3>
              <p className="text-lg md:text-xl text-[#B8860B] mb-4 font-semibold drop-shadow">
                {member.role}
              </p>

              {/* Description */}
              <p className="text-[#4b2e2e]/90 text-base md:text-lg mb-4 leading-relaxed">
                {member.description}
              </p>

              {/* Key Roles */}
              <ul className="space-y-2 border-l-4 border-[#E4B464] pl-4 text-sm md:text-base text-[#5a3d2b] mb-4">
                {member.keyRoles.map((role, idx) => (
                  <li key={idx} className="relative leading-snug">
                    <span className="absolute -left-3 top-1 w-2 h-2 bg-[#D8A24A] rounded-full shadow-sm"></span>
                    {role}
                  </li>
                ))}
              </ul>

              {/* LinkedIn Button */}
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 md:px-6 md:py-3 bg-[#0077B5] text-white font-semibold text-sm md:text-base rounded-lg shadow hover:bg-[#005f8d] transition-colors duration-300"
              >
                View LinkedIn
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
