"use client";

export default function Events() {
  return (
    <div
      id="itinerary"
      className="flex scroll-mt-6 flex-col justify-center mt-20 lg:mt-40 items-center"
    >
      <p className="md:text-2xl text-[16px] text-[#B35800] font-hindi-serif">
        दो दिनों का शुभ उत्सव
      </p>
      <h2
        className="text-[#B35800] font-hindi-calligraphy text-center
            md:text-5xl text-[32px] lg:text-[74px] leading-normal mt-2 font-normal py-1"
      >
        शुभ विवाह कार्यक्रम
      </h2>

    
      <div className="bg-[url('/assets/date_frame.webp')] bg-no-repeat bg-cover bg-center flex items-center justify-center w-85 min-h-[100px] md:w-140 md:min-h-[160px]">
        <h2 className="text-[#B35800] font-hindi-calligraphy text-[18px] font-normal md:text-2xl lg:text-[28px] px-4 py-2 text-center leading-normal">
          शुक्रवार, 11 दिसंबर 2026
        </h2>
      </div>

      <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 py-6 md:mt-20 mt-6">
        <img
          src="/assets/haldi_event.webp"
          alt="हल्दी उत्सव"
          className="w-[250px] sm:w-[220px] md:w-[280px]"
        />
        <h2 className="text-[#B35800] font-hindi-calligraphy text-[28px] md:text-3xl lg:text-[46px] mt-4 leading-normal font-normal py-1">
          हल्दी उत्सव
        </h2>
        <p className="text-[#B35800] font-hindi-serif text-[16px] md:text-lg mt-1">
          सुबह 11:30 बजे से
        </p>

        <p className="text-[#B35800] font-hindi-body text-sm md:text-base leading-relaxed mt-1">
          स्थान :- ओपन क्लोज़ एवं मंडपम
        </p>
      </div>

      <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 py-6 md:mt-20 mt-6">
        <img
          src="/assets/sangeet_event.webp"
          alt="संगीत संध्या"
          className="w-[250px] sm:w-[220px] md:w-[280px]"
        />
        <h2 className="text-[#B35800] font-hindi-calligraphy text-[28px] md:text-3xl lg:text-[46px] mt-4 leading-normal font-normal py-1">
          संगीत संध्या
        </h2>
        <p className="text-[#B35800] font-hindi-serif text-[16px] md:text-lg mt-1">
          शाम 7:00 बजे से
        </p>

        <p className="text-[#B35800] font-hindi-body text-sm md:text-base leading-relaxed mt-1">
          स्थान :- रेगलिया
        </p>
      </div>

      <div className="flex items-center w-full md:mt-16 mt-6 mb-13">
        <div className="flex-1">
          <div className="border-t-2 border-[#B35800]" />
          <div className="border-t border-[#B35800] mt-1" />
        </div>

        <span className="mx-4 text-[#B35800] text-lg">✦</span>

        <div className="flex-1">
          <div className="border-t-2 border-[#B35800]" />
          <div className="border-t border-[#B35800] mt-1" />
        </div>
      </div>



      <div className="bg-[url('/assets/date_frame.webp')] bg-no-repeat bg-cover bg-center flex items-center justify-center w-85 min-h-[100px] md:w-140 md:min-h-[160px]">
        <h2 className="text-[#B35800] font-hindi-calligraphy text-[18px] font-normal md:text-2xl lg:text-[28px] px-4 py-2 text-center leading-normal">
          शनिवार, 12 दिसंबर 2026
        </h2>
      </div>

      <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 py-6 md:mt-20 mt-6">
        <img
          src="/assets/varmala.webp"
          alt="वरमाला"
          className="w-[250px] sm:w-[220px] md:w-[280px]"
        />
        <h2 className="text-[#B35800] font-hindi-calligraphy text-[28px] md:text-3xl lg:text-[46px] mt-4 leading-normal font-normal py-1">
          वरमाला
        </h2>
        <p className="text-[#B35800] font-hindi-serif text-[16px] md:text-lg mt-1">
          शाम 4:30 बजे से
        </p>

        <p className="text-[#B35800] font-hindi-body text-sm md:text-base leading-relaxed mt-1">
          स्थान :- सन डेक
        </p>
      </div>

      <div className="flex flex-col items-center rounded-2xl lg:py-12 lg:px-20 px-6 py-6 md:mt-20 mt-6">
        <img
          src="/assets/phere.webp"
          alt="फेरे एवं प्रीतिभोज"
          className="w-[250px] sm:w-[220px] md:w-[280px]"
        />
        <h2 className="text-[#B35800] font-hindi-calligraphy text-[28px] md:text-3xl lg:text-[46px] mt-4 leading-normal font-normal py-1">
          फेरे एवं प्रीतिभोज
        </h2>
        <p className="text-[#B35800] font-hindi-serif text-[16px] md:text-lg mt-1">
          शाम 6:01 बजे से
        </p>

        <p className="text-[#B35800] font-hindi-body text-sm md:text-base leading-relaxed mt-1">
          स्थान :- उत्सव
        </p>
      </div>
    </div>
  );
}
