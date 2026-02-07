import React from 'react';

const DoaModal = ({ doa, onClose }) => {
  if (!doa) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 md:p-8 rounded-t-3xl z-10">
          <h2 className="text-2xl md:text-3xl font-bold leading-tight">
            {doa.doa}
          </h2>
        </div>
        
        <div className="p-6 md:p-8 space-y-6">
          <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-2xl p-6 md:p-8 border-2 border-emerald-100 shadow-inner">
            <p className="text-3xl md:text-4xl lg:text-5xl text-right text-emerald-900 font-arabic leading-loose">
              {doa.ayat}
            </p>
          </div>
          
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border-l-4 border-gray-400">
            <p className="text-sm text-gray-500 font-semibold mb-2 uppercase tracking-wide">
              Latin
            </p>
            <p className="text-lg md:text-xl text-gray-700 italic leading-relaxed">
              {doa.latin}
            </p>
          </div>
          
          {/* Translation */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-l-4 border-blue-500">
            <p className="text-sm text-blue-600 font-semibold mb-3 uppercase tracking-wide flex items-center gap-2">
              <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">
                ID
              </span>
              Terjemahan
            </p>
            <p className="text-gray-800 text-lg leading-relaxed">
              {doa.artinya}
            </p>
          </div>
        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 p-6 rounded-b-3xl border-t-2 border-gray-100">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoaModal;