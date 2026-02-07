import { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import DoaCard from './components/DoaCard';
import DoaModal from './components/DoaModal';
import Footer from './components/Footer';
import useDoa from './hooks/useDoa';
import './App.css';

function App() {
  const { doaList, loading, error, refetch } = useDoa();
  const [filteredDoa, setFilteredDoa] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoa, setSelectedDoa] = useState(null);

  useEffect(() => {
    if (searchTerm === '') {
      setFilteredDoa(doaList);
    } else {
      const filtered = doaList.filter(doa =>
        doa.doa.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doa.latin.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doa.artinya.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredDoa(filtered);
    }
  }, [searchTerm, doaList]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6">
            <div className="relative">
              <Loader2 className="w-16 h-16 text-emerald-600 animate-spin" />
              <div className="absolute inset-0 w-16 h-16 border-4 border-emerald-200 rounded-full"></div>
            </div>
            <p className="text-gray-600 text-lg font-medium">Memuat doa-doa...</p>
          </div>
        )}

        {error && (
          <div className="max-w-md mx-auto">
            <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-6 shadow-lg">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="text-red-800 font-bold text-lg mb-2">
                    Terjadi Kesalahan
                  </h3>
                  <p className="text-red-700 mb-4">{error}</p>
                  <button 
                    onClick={refetch}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
                  >
                    Coba Lagi
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && (
          <>
            <SearchBar 
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              resultCount={filteredDoa.length}
            />
            
            {filteredDoa.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filteredDoa.map((doa) => (
                  <DoaCard 
                    key={doa.id} 
                    doa={doa}
                    onClick={() => setSelectedDoa(doa)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-gray-500 text-xl mb-2">
                  Tidak ada doa yang ditemukan
                </p>
                <p className="text-gray-400">
                  dengan kata kunci "{searchTerm}"
                </p>
                <button
                  onClick={() => setSearchTerm('')}
                  className="mt-6 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                >
                  Reset Pencarian
                </button>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
      <DoaModal doa={selectedDoa} onClose={() => setSelectedDoa(null)} />
    </div>
  );
}

export default App;