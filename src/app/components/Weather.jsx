"use client";


const requestNames = [
  "सहदेव धानुका",
  "अनीता अर्जुन धानुका",
  "रीना रमेश धानुका",
  "पूनम महेश धानुका",
  "वीणा हनुमान धानुका",
  "राजकुमारी भीखम धानुका",
  "प्रियंका राजेश धानुका",
  "प्रियंका अंकुर धानुका",
  "कंचन अनुज धानुका",
  "दिशा कुणाल धानुका",
  "शिंजिनी जीवितेश धानुका",
  "मनीष",
  "जीवांश, जीवांकुश",
  "युग धानुका",
];



export default function Weather() {
  return (
    <section
      id="weather"
      className="w-full scroll-mt-6 px-0 md:px-10 flex flex-col items-center gap-16"
    >
    

      {/* Special request card */}
       <div
        className="w-full max-w-xl rounded-3xl bg-gradient-to-br from-[#8c1212] to-[#5c0505]
        border border-[#a8641a]/60 px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
      >
        <p className="text-[22px] md:text-3xl text-[#d4a63c] font-hindi-calligraphy font-normal leading-normal">
          सपरिवार स्वागतकर्ता
        </p>

        <div className="mt-4 space-y-2">
          {requestNames.map((name) => (
            <p
              key={name}
              className="text-[15px] md:text-xl text-[#f6e6dc] font-hindi-body leading-relaxed"
            >
              {name}
            </p>
          ))}
        </div>

 
      </div>
    </section>
  );
}













