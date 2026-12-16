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
        <h2 className="text-[#B35800] font-hindi-calligraphy text-center mt-14 md:text-5xl text-[38px] lg:text-[62px] leading-normal font-normal py-1">
          शुभम सा
        </h2>
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (पौत्र — स्वर्गीय महावीर प्रसाद धानुका एवं स्वर्गीय कृष्णा देवी धानुका)
        </p>
        <p className="text-[#B35800] font-hindi-body lg:text-[26px] md:text-2xl mt-2 text-[16px] leading-relaxed">
          (सुपुत्र — श्री सुरेश धानुका एवं श्रीमती ज्योति धानुका)
        </p>

        <p className="text-[#B35800] font-hindi-calligraphy text-center md:text-3xl text-[26px] lg:text-[38px] leading-normal font-normal py-4">
          संग
        </p>
        <h2 className="text-[#B35800] font-hindi-calligraphy text-center text-[38px] sm:text-6xl lg:text-[62px] leading-normal font-normal py-1">
          हेमांशी (चारमी)
        </h2>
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
        <Venue/>
      </div>
    </div>
  );
}