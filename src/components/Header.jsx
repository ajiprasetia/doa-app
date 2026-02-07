import React from "react";

const Header = () => {
  return (
    <header className="bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="text-center space-y-4">
          <div className="inline-block animate-bounce">
            <span className="text-6xl md:text-7xl">📿</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-3 tracking-tight">
            Kumpulan Doa Harian
          </h1>

          <p className="text-lg md:text-xl text-emerald-50 max-w-2xl mx-auto leading-relaxed">
            Doa-doa pilihan untuk menemani kehidupan sehari-hari
          </p>

          <div className="flex items-center justify-center gap-2 pt-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-100"></div>
            <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-200"></div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 48H1440V0C1440 0 1080 48 720 48C360 48 0 0 0 0V48Z"
            fill="rgb(240, 253, 250)"
          />
        </svg>
      </div>
    </header>
  );
};

export default Header;
