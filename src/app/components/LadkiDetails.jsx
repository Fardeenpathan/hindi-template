"use client";
import { useState } from "react";
import ScratchText from "../components/ScratchText";
import MarriageCountdown from "../components/MarriageCountdown";
import LadkiEvents from "../components/LadkiEvents";
// import Wardrobe from "../components/Wardrobe";
import PhotoGallery from "../components/PhotoGallery";
import Venue from "../components/Venues";
import LadkiWeather from "../components/LadkiWeather";

export default function LadkiDetails() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="mx-auto w-full max-w-4xl text-center md:p-2">
      <p className="text-[17px] md:text-2xl text-[#B35800] font-cormorant-garamond">
        With the Divine Blessings Granddaughter of Late Smt. Kamla Devi Ji & Late Shri Sheshmal Sa
Burad
      </p>

      <div className="mt-8 text-center">
        <h2 className="text-[#B35800] great-vibes-regular text-center mt-14 md:text-4xl text-[38px] lg:text-[60px] leading-tight font-bold">
          Hemanshi (Charmi)
        </h2>
        
        <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl mt-2 text-[16px]">
          (Daughter of Smt. Sunita & Shri Praveen Burad)
        </p>
   <p className="text-[#B35800] font-cormorant-garamond text-center md:text-3xl text-[24px] lg:text-[36px] leading-tight font-medium py-4">
            Weds
          </p>
        <h2 className="text-[#B35800] great-vibes-regular text-center text-[38px] sm:text-7xl lg:text-[60px] leading-tight font-bold">
          Shubham Sa
        </h2>

        <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl text-[16px]">
          (Grandson of Late. Rukmanidevi Bahadurchandsa Bhandari)
        </p>
        <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl mt-2 text-[16px]">
         (Son of Late Smt. Rajshree Ji / Smt. Deepa Ji Devendra Sa Bhandari)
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
        <PhotoGallery />
        <LadkiWeather />
       
      </div>
    </div>
  );
}
