import { Search, X } from 'lucide-react';

const SearchBar = ({ searchTerm, setSearchTerm, resultCount }) => {
  return (
    <div className="max-w-3xl mx-auto mb-8 space-y-4">
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity"></div>
        
        <div className="relative">
          <Search 
            className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-emerald-500 transition-colors" 
            size={22} 
          />
          
          <input
            type="text"
            placeholder="Cari doa... (contoh: makan, tidur, perjalanan)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-14 py-5 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none shadow-lg text-gray-700 text-lg bg-white transition-all hover:shadow-xl"
          />
          
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors"
              aria-label="Clear search"
            >
              <X size={22} />
            </button>
          )}
        </div>
      </div>
      
      {resultCount !== undefined && (
        <div className="text-center">
          <p className="text-gray-600 text-lg">
            Total{' '}
            <span className="font-bold text-emerald-700 text-xl">
              {resultCount}
            </span>{' '}
            doa
            {searchTerm && (
              <span className="text-gray-500">
                {' '}untuk "{searchTerm}"
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;