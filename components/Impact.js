"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Impact() {
  const impacts = [
    {
      title: "Community Engagement & Advocacy",
      desc: "We organize dialogues, art exhibitions, school outreach programs, and workshops that encourage open conversations and community-driven solutions.",
      img: "/images/impact1.jpg",
    },
    {
      title: "Women & Girl Child Empowerment Wing",
      desc: "This special wing focuses on uplifting women and girls through targeted programs addressing period poverty, menstrual hygiene management, and gender-based violence (GBV) recovery.",
      img: "/images/impact2.jpg",
    },
    {
      title: "Art for Awareness",
      desc: "We create thought-provoking performances, short films, and visual art campaigns that shine a light on key social issues, from menstrual health to gender rights and environmental sustainability.",
      img: "/images/impact3.jpg",
    },
    {
      title: "Digital Empowerment Hub",
      desc: "Our Digital Hub equips young people with practical skills in graphic design, digital marketing, content creation, and photography—empowering them to become creators, freelancers, and changemakers in the digital economy.",
      img: "/images/impact4.jpg",
    },
  ];

  const container = {
    show: {
      transition: {
        staggerChildren: 1.2,
        repeat: Infinity,
        repeatDelay: 2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -60 },
  };

  return (
    <section
      id="impact"
      className="relative py-24 px-6 md:px-20 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #fffefdff, #EFE1C8, #c7ab74ff, #5e4914ff)", // duller nude/chocolate gradient
      }}
    >
      <h2 className="text-5xl font-extrabold text-center mb-6 tracking-wide text-[#4B2E2E] drop-shadow-md">
        🎭 What We Do
      </h2>
      <p className="text-center text-lg md:text-xl text-[#3F2D21] max-w-4xl mx-auto mb-16 leading-relaxed font-semibold">
        At The Umundu Artivism, we blend creativity with community impact through four main pillars:
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-6"
      >
        {impacts.map((item, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            transition={{
              duration: 2.5,
              delay: idx * 1.2,
              repeat: Infinity,
              repeatType: "loop",
              repeatDelay: 4,
            }}
            className="relative bg-[#FFF9F0]/95 rounded-3xl p-6 md:p-8 shadow-lg w-full max-w-md text-center flex flex-col items-center"
          >
            <div className="w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden mb-4 border-4 border-[#D4A373] shadow-inner">
              <Image
                src={item.img}
                alt={item.title}
                width={144}
                height={144}
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-[#4B2E2E] mb-2">
              {item.title}
            </h3>
            <p className="text-[#3F2D21] text-sm md:text-base leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
