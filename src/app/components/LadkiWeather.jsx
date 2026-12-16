"use client";
import { FaWhatsapp } from "react-icons/fa";

const requestNames = [
  "Sushila- Rajkumar Burad",
  "Kanta- Dinesh Burad",
  "Sunita- Praveen Burad",
  "Sejal Burad and Daksh Burad",
  "And Entire Burad’s Family",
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
        <p className="text-[16px] tracking-[0.3em] uppercase text-[#d4a63c] font-semibold mt-2">
          Samdhi Parivar
        </p>

        <div className="mt-2 space-y-2">
          <p className="text-[14px] md:text-2xl text-[#f6e6dc]">
            Shri Mahendrachand Sa Bhandari, Sanjay Sa, Dhamendra Sa, Devandar
            Sa, Jitendra Sa, Hitendra Sa, Deepak Sa, Shekhar Sa, Pranay Sa,
            Divyam Sa, Nikshit Sa, Ishaan Sa, Ronit Sa, Hridaay Sa & Entire
            Bhandari Family (Falna & Mumbai)
          </p>
        </div>
      </div>

      {/* Special request card */}
      <div
        className="w-full max-w-xl rounded-3xl bg-gradient-to-br from-[#8c1212] to-[#5c0505]
        border border-[#a8641a]/60 px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
      >
        <p className="text-[16px] tracking-[0.3em] uppercase text-[#d4a63c] font-semibold">
          Warm Regards,
        </p>

        <div className="mt-4 space-y-.5">
          {requestNames.map((name) => (
            <p
              key={name}
              className="text-[15px] md:text-2xl text-[#f6e6dc]"
            >
              {name}
            </p>
          ))}
        </div>

        <div className="mx-auto my-3 h-px w-24 bg-[#d4a63c]/50 mt-4" />
        <p className="text-[16px] tracking-[0.3em] uppercase text-[#d4a63c] font-semibold mt-2">
          R S V P
        </p>

        <div className="mt-2 space-y-2">
          <p className="text-[14px] md:text-2xl text-[#f6e6dc] ">
            Praveen Burad -{" "}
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
            Kiran Jain - +91 8156010265 / +91 8780201122 <br />
            Laxman Nahar - +91 9962122297
            <br />
            Daksh Burad- {" "}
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
