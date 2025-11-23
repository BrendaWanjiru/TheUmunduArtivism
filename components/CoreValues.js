"use client";

const values = [
  {
    title: "Integrity",
    color: "text-[#4B2E2E]",
    bg: "bg-[#F7EFE8]",
    description: "We uphold honesty, transparency, and accountability in all our actions.",
  },
  {
    title: "Creativity",
    color: "text-[#6D4C3D]",
    bg: "bg-[#F3E5D0]",
    description: "Creativity is at the heart of Umundu Artivism, inspiring transformation.",
  },
  {
    title: "Collaboration",
    color: "text-[#5C3B2E]",
    bg: "bg-[#EEDCC6]",
    description: "Partnerships strengthen our impact with collective action.",
  },
  {
    title: "Inclusivity",
    color: "text-[#4E342E]",
    bg: "bg-[#EDD8C0]",
    description: "Everyone has a voice, opportunity, and respect in our programs.",
  },
  {
    title: "Behavior Change & Communication",
    color: "text-[#7A4F32]",
    bg: "bg-[#F0E1CF]",
    description: "We shift harmful norms using dialogue and awareness campaigns.",
  },
  {
    title: "Impact",
    color: "text-[#8B5E3B]",
    bg: "bg-[#F5E7D6]",
    description: "Our goal is real, lasting change in communities and individuals.",
  },
];

export default function CoreValues() {
  return (
    <section id="core-values" className="py-28 px-10 md:px-20 bg-[#F7F0E8]">
      <h2 className="text-center text-5xl md:text-6xl font-extrabold mb-16 text-[#4B2E2E]">
        Our Core Values
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16 max-w-6xl mx-auto">
        {values.map((value, index) => {
          // Dynamic rotation and border radius for each card
          const rotations = ["-2deg", "1deg", "-1deg", "2deg", "-1.5deg", "1.5deg"];
          const borderStyles = [
            "rounded-[2.5rem_1rem_2rem_1.5rem]",
            "rounded-[1.5rem_2rem_2.5rem_1rem]",
            "rounded-[2rem_1.5rem_2rem_2rem]",
            "rounded-[1rem_2.5rem_1.5rem_2rem]",
            "rounded-[2rem_2rem_1rem_1.5rem]",
            "rounded-[1.5rem_1rem_2.5rem_2rem]",
          ];

          return (
            <div
              key={index}
              className={`${value.bg} ${borderStyles[index]} p-8 shadow-[0_10px_25px_rgba(0,0,0,0.1)] 
                hover:shadow-[0_15px_35px_rgba(0,0,0,0.15)] transition-all duration-500`}
              style={{ transform: `rotate(${rotations[index]})` }}
            >
              <h3 className={`text-3xl font-bold mb-4 ${value.color} drop-shadow-sm`}>
                {value.title}
              </h3>
              <p className="text-[#3F2D21] leading-relaxed text-lg">{value.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
