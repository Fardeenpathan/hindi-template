"use client";
import { FaWhatsapp } from "react-icons/fa";

const requestNames = [
  "सुशीला - राजकुमार बुराड़",
  "कांता - दिनेश बुराड़",
  "सुनीता - प्रवीण बुराड़",
  "सेजल बुराड़ एवं दक्ष बुराड़",
  "एवं समस्त बुराड़ परिवार",
];

export default function LadkiWeather() {
  return (
    <section
      id="weather"
      className="w-full scroll-mt-6 px-0 md:px-10 flex flex-col items-center gap-16"
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-gradient-to-br from-[#8c1212] to-[#5c0505]
        border border-[#a8641a]/60 px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
      >
        <p className="text-[22px] md:text-3xl text-[#d4a63c] font-hindi-calligraphy font-normal leading-normal mt-2">
          समधी परिवार
        </p>

        <div className="mt-3 space-y-2">
          <p className="text-[14px] md:text-xl text-[#f6e6dc] font-hindi-body leading-relaxed">
            श्री महेंद्रचंद सा भंडारी, संजय सा, धर्मेंद्र सा, देवेंद्र सा,
            जितेंद्र सा, हितेंद्र सा, दीपक सा, शेखर सा, प्रणय सा, दिव्यम सा,
            निक्षित सा, ईशान सा, रोनित सा, हृदय सा एवं समस्त भंडारी परिवार
            (फालना एवं मुंबई)
          </p>
        </div>
      </div>

      {/* Special request card */}
      <div
        className="w-full max-w-xl rounded-3xl bg-gradient-to-br from-[#8c1212] to-[#5c0505]
        border border-[#a8641a]/60 px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
      >
        <p className="text-[22px] md:text-3xl text-[#d4a63c] font-hindi-calligraphy font-normal leading-normal">
          सादर निवेदक
        </p>

        <div className="mt-4 space-y-1">
          {requestNames.map((name) => (
            <p
              key={name}
              className="text-[15px] md:text-xl text-[#f6e6dc] font-hindi-body leading-relaxed"
            >
              {name}
            </p>
          ))}
        </div>

        <div className="mx-auto my-3 h-px w-24 bg-[#d4a63c]/50 mt-4" />
        <p className="text-[22px] md:text-3xl text-[#d4a63c] font-hindi-calligraphy font-normal leading-normal mt-2">
          संपर्क सूत्र (RSVP)
        </p>

        <div className="mt-3 space-y-2">
          <p className="text-[14px] md:text-xl text-[#f6e6dc] font-hindi-body leading-relaxed">
            प्रवीण बुराड़ -{" "}
            <a
              href="https://wa.me/919820141726"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg underline"
            >
              <FaWhatsapp size={16} className="text-[#f6e6dc]" />
              +91 9820141726
            </a>
            / +91 8928141995
            <br />
            किरण जैन - +91 8156010265 / +91 8780201122 <br />
            लक्ष्मण नाहर - +91 9962122297
            <br />
            दक्ष बुराड़ -{" "}
            <a
              href="https://wa.me/919987451470"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg underline"
            >
              <FaWhatsapp size={16} className="text-[#f6e6dc]" />
              +91 99874 51470
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
