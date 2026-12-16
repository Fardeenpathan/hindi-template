"use client";

const venues = [
  {
    title: "ग्रीन पैराडाइज़",
    place: "परूजन गाँव, मरोली-उभराट रोड, परूजन, गुजरात 396436",
    link: "https://maps.app.goo.gl/UV5wyMDMS98VNZvf6",
  },
];

export default function Venues() {
  return (
    <>
    <section id="venue" className="w-full scroll-mt-6 px-4 md:px-10 py-20 flex flex-col items-center">
      {/* Heading */}
      <h2
        className="text-[#B35800] font-hindi-calligraphy text-center
            md:text-5xl text-[32px] lg:text-[74px] leading-normal mt-2 font-normal py-1"
      >
        विवाह स्थल
      </h2>

      {/* Pin icon */}
      <svg
        className="mt-4 w-8 h-8 text-[#b8903a]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg>

      {/* Cards */}
      <div className="mt-4 w-full max-w-4xl grid grid-cols-1 md:grid-cols-1 gap-6 md:gap-8">
        {venues.map((v) => (
          <div key={v.title} className="flex flex-col items-center text-center">
            <h3 className="mt-2 text-2xl md:text-3xl text-[#B35800] font-hindi-calligraphy font-normal leading-normal">
              {v.title}
            </h3>
            <h3 className="mt-4 text-[15px] md:text-xl text-[#B35800] font-hindi-body leading-relaxed">
              {v.place}
            </h3>

            <a
              href={v.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full rounded-full border border-[#c9a45c] bg-[#f3e4c8]/70
              py-3 text-base text-[#B35800] font-hindi-serif font-medium
              hover:bg-[#B35800] hover:text-white transition-colors"
            >
              लोकेशन देखने के लिए टैप करें
            </a>
          </div>
        ))}
      </div>
      <div className="flex flex-col-1 gap-4 justify-center items-center md:mt-22 mt-12">
        <a href="https://www.instagram.com/theinvitearc/" target="_blank">
          <img
            src="/assets/instagram.png"
            alt="icon"
            className="w-5 h-5"
          />
        </a>
      </div>
      <p className="text-xl md:text-xl lg:text-[20px] text-[#B35800] mt-2 md:mt-2 text-center font-cormorant-garamond">
        ©
        <a href="https://invitearc.com/" target="_blank">
          InviteArc 
        </a>
         2026
      </p>
    </section>
    </>
  );
}
