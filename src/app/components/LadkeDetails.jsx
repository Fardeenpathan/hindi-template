'use client';
import { useState } from "react";
import ScratchText from "../components/ScratchText";
import MarriageCountdown from "../components/MarriageCountdown";
import Events from "../components/Events";
import Wardrobe from "../components/Wardrobe";
import PhotoGallery from "../components/PhotoGallery";
import Venue from "../components/Venues";
import Weather from "../components/Weather";

export default function LadkeDetails() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="mx-auto w-full max-w-4xl text-center md:p-2">

      <p className="text-[17px] md:text-2xl text-[#B35800] font-hindi-serif leading-relaxed">
        हम आपको शुभ विवाह के पावन अवसर पर सस्नेह आमंत्रित करते हैं
      </p>

      <div className="mt-8 text-center">
        <div className="mt-14 flex justify-center">
          <img
            src="/assets/shubham-name.png"
            alt="शुभम सा"
            className="h-[66px] sm:h-[78px] md:h-[94px] w-auto object-contain"
          />
        </div>
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (पुत्र — स्वर्गीय महावीर प्रसाद धानुका एवं स्वर्गीय कृष्णा देवी धानुका)
        </p>
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (सुपुत्र — श्री सुरेश धानुका एवं श्रीमती ज्योति धानुका)
        </p>

        <p className="text-[#B35800] font-hindi-calligraphy text-center md:text-3xl text-[26px] lg:text-[38px] leading-normal font-normal py-4">
          संग
        </p>
        <div className="flex justify-center">
          <img
            src="/assets/hemanshi-name.png"
            alt="हेमांशी"
            className="h-[78px] sm:h-[92px] md:h-[110px] w-auto object-contain"
          />
        </div>
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (पौत्री — स्वर्गीय रमणिकलाल मणिकलाल संघवी एवं श्रीमती विजया बेन संघवी)
        </p>
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (सुपुत्री — श्री हितेश संघवी एवं श्रीमती रश्मि संघवी)
        </p>

        <ScratchText onReveal={() => setRevealed(true)} />

        {revealed && (
          <div className="countdown-fade-in">
            <MarriageCountdown />
          </div>
        )}

        <Events />
        <Wardrobe />
        <PhotoGallery />
        <Weather />
        <Venue />
      </div>
    </div>
  );
}