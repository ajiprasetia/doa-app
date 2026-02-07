import { useState, useEffect } from 'react';

const useDoa = () => {
  const [doaList, setDoaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getFallbackData = () => [
    {
      id: "1",
      doa: "Doa Sebelum Makan",
      ayat: "اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
      latin: "Allahumma baarik lanaa fiimaa rozaqtanaa wa qinaa 'adzaa bannaar.",
      artinya: "Ya Allah, berkahilah kami dalam rezeki yang Engkau berikan kepada kami dan peliharalah kami dari siksa api neraka."
    },
    {
      id: "2",
      doa: "Doa Sesudah Makan",
      ayat: "اَلْحَمْدُ ِللهِ الَّذِىْ اَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِيْنَ",
      latin: "Alhamdu lillahil ladzi ath-amanaa wa saqoonaa wa ja'alanaa minal muslimiin.",
      artinya: "Segala puji bagi Allah yang telah memberi kami makan dan minum serta menjadikan kami termasuk dari golongan orang-orang muslim."
    },
    {
      id: "3",
      doa: "Doa Sebelum Tidur",
      ayat: "بِسْمِكَ اللّٰهُمَّ اَحْيَا وَاَمُوْتُ",
      latin: "Bismika Allahumma ahyaa wa amuutu.",
      artinya: "Dengan menyebut nama-Mu ya Allah, aku hidup dan aku mati."
    },
    {
      id: "4",
      doa: "Doa Bangun Tidur",
      ayat: "اَلْحَمْدُ ِللهِ الَّذِيْ اَحْيَانَا بَعْدَ مَااَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ",
      latin: "Alhamdu lillahil ladzi ahyaanaa ba'da maa amaatanaa wa ilaihin nusyuuru.",
      artinya: "Segala puji bagi Allah yang telah menghidupkan kami sesudah kami mati (tertidur) dan hanya kepada-Nya kami kembali."
    },
    {
      id: "5",
      doa: "Doa Masuk Kamar Mandi",
      ayat: "اَللّٰهُمَّ اِنِّى اَعُوْذُبِكَ مِنَ الْخُبُثِ وَالْخَبَآئِثِ",
      latin: "Allahumma innii a'udzu bika minal khubutsi wal khoaaitsi.",
      artinya: "Ya Allah, aku berlindung kepada-Mu dari godaan setan laki-laki dan setan perempuan."
    },
    {
      id: "6",
      doa: "Doa Keluar Kamar Mandi",
      ayat: "غُفْرَانَكَ اَلْحَمْدُ ِللهِ الَّذِيْ اَذْهَبَ عَنِّى اْلاَذَى وَعَافَانِيْ",
      latin: "Ghufraanaka alhamdu lillahil ladzi adzhaba 'annil adzaa wa 'aafaanii.",
      artinya: "Ampunan-Mu. Segala puji bagi Allah yang telah menghilangkan penyakit dariku dan yang telah memberiku kesehatan."
    },
    {
      id: "7",
      doa: "Doa Akan Bepergian",
      ayat: "اَللّٰهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هٰذَا وَاطْوِعَنَّابُعْدَهُ اَللّٰهُمَّ اَنْتَ الصَّاحِبُ فِى السَّفَرِوَاْلخَلِيْفَةُفِى اْلاَهْلِ",
      latin: "Allahumma hawwin 'alainaa safaranaa hadzaa wathwi 'annaa bu'dahu. Allahumma antash-shahibu fis-safari, walkhalifatu fil ahli.",
      artinya: "Ya Allah, mudahkanlah kami bepergian ini, dan dekatkanlah kejauhannya. Ya Allah yang menemani dalam bepergian, dan Engkau pula yang melindungi keluarga."
    },
    {
      id: "8",
      doa: "Doa Naik Kendaraan",
      ayat: "بِسْمِ اللهِ مَجْرٖىهَا وَمُرْسٰىهَا اِنَّ رَبِّيْ لَغَفُوْرٌ رَّحِيْمٌ",
      latin: "Bismillahi majrehaa wa mursaahaa inna rabbii laghofuurur rohiim.",
      artinya: "Dengan nama Allah yang menjalankannya dan menghentikannya. Sesungguhnya Tuhanku Maha Pengampun lagi Maha Penyayang."
    },
    {
      id: "9",
      doa: "Doa Ketika Turun Hujan",
      ayat: "اَللّٰهُمَّ صَيِّبًا نَافِعًا",
      latin: "Allahumma shoyyiban nafi'an.",
      artinya: "Ya Allah, curahkanlah air hujan yang bermanfaat."
    },
    {
      id: "10",
      doa: "Doa Bersin",
      ayat: "اَلْحَمْدُ ِللهِ",
      latin: "Alhamdu lillah.",
      artinya: "Segala puji bagi Allah."
    },
    {
      id: "11",
      doa: "Doa Untuk Orang Yang Bersin",
      ayat: "يَرْحَمُكَ اللهُ",
      latin: "Yarhamukallah.",
      artinya: "Semoga Allah merahmatimu."
    },
    {
      id: "12",
      doa: "Doa Ketika Ada Petir",
      ayat: "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ",
      latin: "Subhanalladzi yusabbihur ro'du bihamdihi walmala-ikatu min khiifatihi.",
      artinya: "Maha Suci Allah, guruh bertasbih memuji-Nya, begitu juga para malaikat karena takut kepada-Nya."
    },
    {
      id: "13",
      doa: "Doa Masuk Masjid",
      ayat: "اَللّٰهُمَّ افْتَحْ لِيْ اَبْوَابَ رَحْمَتِكَ",
      latin: "Allahummaf tahlii abwaaba rohmatika.",
      artinya: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu."
    },
    {
      id: "14",
      doa: "Doa Keluar Masjid",
      ayat: "اَللّٰهُمَّ اِنِّى اَسْأَلُكَ مِنْ فَضْلِكَ",
      latin: "Allahumma innii as-aluka min fadhlika.",
      artinya: "Ya Allah, sesungguhnya aku memohon kepada-Mu dari karunia-Mu."
    },
    {
      id: "15",
      doa: "Doa Ketika Mendengar Adzan",
      ayat: "اَللّٰهُمَّ رَبَّ هٰذِهِ الدَّعْوَةِ التَّامَّةِ وَالصَّلاَةِ الْقَآئِمَةِ اٰتِ مُحَمَّدًا الْوَسِيْلَةَ وَالْفَضِيْلَةَ وَابْعَثْهُ مَقَامًا مَّحْمُوْدًا الَّذِيْ وَعَدْتَهُ",
      latin: "Allahumma robba haadzihid da'watit taammah wash sholaatil qoo-imah, aati Muhammadanil wasiilata wal fadhiilah, wab'ats-hu maqoomam mahmuu-danil ladzii wa'adtahu.",
      artinya: "Ya Allah Tuhan pemilik seruan yang sempurna ini, shalat yang telah dikumandangkan, berikanlah kepada Nabi Muhammad wasilah dan karunia, dan bangkitkanlah dia pada tempat yang terpuji yang telah Engkau janjikan kepadanya."
    }
  ];

  const loadDoaData = () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load data from local function
      const data = getFallbackData();
      setDoaList(data);
      
    } catch (err) {
      setError('Terjadi kesalahan saat memuat data');
      console.error('Error loading doa:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDoaData();
  }, []);

  return { doaList, loading, error, refetch: loadDoaData };
};

export default useDoa;