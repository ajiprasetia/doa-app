import React from 'react';

const DoaCard = ({ doa, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 p-6 cursor-pointer border-l-4 border-emerald-500 hover:border-emerald-600 hover:-translate-y-2 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-100 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="relative z-10">
        <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-emerald-700 transition-colors">
          {doa.doa}
        </h3>
        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-4 mb-4">
          <p className="text-2xl md:text-3xl text-right text-emerald-900 font-arabic leading-loose">
            {doa.ayat}
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-3 mb-3">
          <p className="text-gray-600 italic text-sm md:text-base leading-relaxed">
            {doa.latin}
          </p>
        </div>
        <div className="border-l-2 border-blue-400 pl-3">
          <p className="text-gray-700 text-sm leading-relaxed">
            <span className="font-semibold text-gray-800">Artinya:</span>{" "}
            {doa.artinya.length > 120
              ? `${doa.artinya.substring(0, 120)}...`
              : doa.artinya}
          </p>
        </div>
        <div className="mt-4 flex items-center text-emerald-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
          <span>Lihat detail</span>
          <svg
            className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default DoaCard;
