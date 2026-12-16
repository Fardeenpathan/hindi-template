"use client";
import { useState } from "react";
import ScratchText from "../components/ScratchText";
import MarriageCountdown from "../components/MarriageCountdown";
import LadkiEvents from "../components/LadkiEvents";
// import Wardrobe from "../components/Wardrobe";
// import PhotoGallery from "../components/PhotoGallery";
import Venue from "../components/Venues";
import LadkiWeather from "../components/LadkiWeather";

export default function LadkiDetails() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="mx-auto w-full max-w-4xl text-center md:p-2">
      <p className="text-[17px] md:text-2xl text-[#B35800] font-hindi-serif leading-relaxed">
        स्वर्गीय श्रीमती कमला देवी जी एवं स्वर्गीय श्री शेषमल सा बुराड़ के दिव्य आशीर्वाद से (पौत्री)
      </p>

      <div className="mt-8 text-center">
        <div className="mt-14 flex justify-center">
          <img
            src="/assets/hemanshi-name.png"
            alt="हेमांशी"
            className="h-[78px] sm:h-[92px] md:h-[110px] w-auto object-contain"
          />
        </div>
        
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (सुपुत्री — श्रीमती सुनीता एवं श्री प्रवीण बुराड़)
        </p>
        <p className="text-[#B35800] font-hindi-calligraphy text-center md:text-3xl text-[26px] lg:text-[38px] leading-normal font-normal py-4">
          संग
        </p>
        <div className="flex justify-center">
          <img
            src="/assets/shubham-name.png"
            alt="शुभम सा"
            className="h-[66px] sm:h-[78px] md:h-[94px] w-auto object-contain"
          />
        </div>

        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (पौत्र — स्वर्गीय श्रीमती रुक्मणीदेवी बहादुरचंदसा भंडारी)
        </p>
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (सुपुत्र — स्वर्गीय श्रीमती राजश्री जी / श्रीमती दीपा जी एवं देवेंद्र सा भंडारी)
        </p>

        <ScratchText onReveal={() => setRevealed(true)} />

        {revealed && (
          <div className="countdown-fade-in">
            <MarriageCountdown />
          </div>
        )}

        <LadkiEvents />
         <Venue />
        {/* <Wardrobe /> */}
        {/* <PhotoGallery /> */}
        <LadkiWeather />
       
      </div>
    </div>
  );
}
