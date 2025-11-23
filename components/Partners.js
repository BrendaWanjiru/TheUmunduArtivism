"use client";

export default function Partners() {
  return (
    <section
      id="partners"
      className="py-24 px-6 md:px-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #EEDCC6, #D8BFAA, #C8A47E, #B88A5A)",
      }}
    >
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 tracking-wide text-[#3F2D21] drop-shadow-md">
        Our Partners
      </h2>

      <div className="max-w-4xl mx-auto space-y-8 text-center">
        {[
          "At The Umundu Artivism, we believe in the power of collaboration. Our partners are integral to driving social change, empowering communities, and bringing creative solutions to life.",
          "By working together with youth, community leaders, artists, and organizations, we strengthen our impact and create sustainable, meaningful transformation.",
          "Every partnership we forge reflects our commitment to inclusivity, innovation, and community-driven progress."
        ].map((text, idx) => (
          <p
            key={idx}
            className={`text-lg md:text-xl leading-relaxed font-semibold`}
            style={{ color: idx === 0 ? "#5C3B2E" : idx === 1 ? "#4B2E2E" : "#3F2D21" }}
          >
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}
