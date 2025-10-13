import React, { useState, useEffect } from 'react';
// Menggunakan lucide-react dan elemen DOM standar untuk kompatibilitas Web
import { MapPin, Search, Bell, SlidersHorizontal, Leaf, Apple, Flame, Coffee, IceCream, Star, ChevronDown, ChevronRight, Loader } from 'lucide-react';

// Firebase Imports (berfungsi di Web React)
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, onSnapshot, setDoc } from 'firebase/firestore';

// --- Variabel Global Canvas & Konfigurasi ---
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
const firebaseConfig = JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');

// --- Konstanta Warna (Menggunakan kelas Tailwind CSS) ---
const COLORS = {
  primary: 'text-[#4CAF50]', // Hijau GoHantar
  secondary: 'text-[#FF9800]', // Oranye
  primaryBg: 'bg-[#4CAF50]',
  secondaryBg: 'bg-[#FF9800]',
  lightGrayBg: 'bg-gray-100',
  text: 'text-gray-800',
  textGray: 'text-gray-500',
  borderGray: 'border-gray-100',
};

// --- Data Dummy (untuk inisialisasi awal Firestore) ---
const DUMMY_CATEGORIES = [
  { id: '1', name: 'Sehat', icon: 'leaf' },
  { id: '2', name: 'Vegan', icon: 'apple' },
  { id: '3', name: 'Pedas', icon: 'flame' },
  { id: '4', name: 'Minuman', icon: 'coffee' },
  { id: '5', name: 'Dessert', icon: 'ice-cream' },
];

const DUMMY_RESTAURANTS = [
  { id: 'r1', name: 'Dapur Sehat Organik', mins: 12, rating: 4.8, type: 'Sehat' },
  { id: 'r2', name: 'Nasi Goreng Merah', mins: 25, rating: 4.5, type: 'Populer' },
  { id: 'r3', name: 'Salad Buah Segar', mins: 15, rating: 4.9, type: 'Vegan' },
];

// --- FUNGSI BANTUAN ICON (Menggunakan Lucide) ---
const getCategoryIcon = (iconName) => {
  switch (iconName) {
    case 'leaf': return Leaf;
    case 'apple': return Apple;
    case 'flame': return Flame;
    case 'coffee': return Coffee;
    case 'ice-cream': return IceCream;
    default: return Leaf;
  }
};

// --- Komponen Individual UI (Menggunakan div/p/button) ---

const Header = ({ userId }) => (
  <div className="flex justify-between items-center p-5 border-b border-gray-100 sticky top-0 bg-white z-10">
    <div className="flex items-center space-x-1">
      <MapPin size={20} className={COLORS.primary} />
      <p className="text-base font-bold text-gray-800">Batam, Riau Islands</p>
      <ChevronDown size={20} className="text-gray-800" />
    </div>
    <div className="flex items-center space-x-2">
        <button onClick={() => console.log('Bell button clicked')} className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition duration-150">
            <Bell size={24} className="text-gray-800" />
        </button>
        {userId && (
            // Menampilkan User ID
            <div className="bg-[#FF9800] rounded-lg px-2 py-1">
                <p className="text-xs text-white font-bold max-w-24 truncate" title={userId}>{userId}</p>
            </div>
        )}
    </div>
  </div>
);

const SearchBar = () => (
  <div className="flex items-center bg-gray-100 rounded-xl p-3 my-4 mx-5">
    <Search size={20} className="text-gray-400 mr-2" />
    <input
      type="text"
      placeholder="Cari makanan favorit Anda di GoHantar..."
      className="flex-1 text-base text-gray-700 outline-none bg-transparent placeholder-gray-400"
    />
    <button onClick={() => console.log('Filter button clicked')} className={`${COLORS.primaryBg} rounded-lg p-2 ml-3 hover:opacity-90 transition duration-150`}>
      <SlidersHorizontal size={20} className="text-white" />
    </button>
  </div>
);

const SpecialDealCard = () => (
  <div className="flex items-center bg-green-50 rounded-2xl p-4 mb-6 mx-5 shadow-sm">
    <div className="flex-1 mr-4">
      <p className="text-xl font-extrabold text-green-600 mb-1">Diskon Spesial!</p>
      <p className="text-sm text-gray-700 mb-3">Dapatkan diskon Rp20.000 untuk pesanan pertama.</p>
      <button onClick={() => console.log(''Pesan Sekarang' clicked')} className={`${COLORS.secondaryBg} py-2 px-4 rounded-lg text-white font-semibold text-sm hover:bg-orange-600 transition duration-150`}>
        Pesan Sekarang
      </button>
    </div>
    <img
      src="https://placehold.co/100x100/388E3C/FFFFFF?text=DEAL"
      alt="Special Deal"
      className="w-20 h-20 rounded-xl object-cover"
    />
  </div>
);

const CategoryItem = ({ item }) => {
  const IconComponent = getCategoryIcon(item.icon);
  
  return (
    <button onClick={() => console.log(`Category '${item.name}' clicked`)} className="flex flex-col items-center w-20 mx-2 flex-shrink-0 hover:opacity-90 transition duration-150 ease-in-out focus:outline-none">
      <div className="p-3 bg-green-50 rounded-xl shadow-sm">
        <IconComponent size={24} className={COLORS.primary} />
      </div>
      <p className="text-xs mt-2 text-gray-700 font-medium text-center">{item.name}</p>
    </button>
  );
};

const RestaurantCard = ({ item }) => (
  <button onClick={() => console.log(`Restaurant '${item.name}' clicked`)} className="flex bg-white rounded-2xl mb-4 mx-5 shadow-lg overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer text-left">
    <img
      src={`https://placehold.co/100x100/F0F8FF/4CAF50?text=${item.type}`}
      alt={item.name}
      className="w-28 h-auto object-cover flex-shrink-0"
    />
    <div className="p-4 flex flex-col justify-center flex-1">
      <p className="text-lg font-bold text-gray-800 mb-1">{item.name}</p>
      <div className="flex items-center">
        <Star size={14} className={COLORS.secondary} fill="#FF9800" />
        <span className="text-sm text-gray-800 font-bold ml-1">{item.rating}</span>
        <span className={`text-sm ${COLORS.textGray} ml-2`}>• {item.mins} Menit</span>
      </div>
    </div>
  </button>
);

// --- Komponen Utama Aplikasi (GoHantar) ---
const GoHantarApp = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState(DUMMY_CATEGORIES);
  const [db, setDb] = useState(null);
  const [auth, setAuth] = useState(null);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Inisialisasi Firebase dan Autentikasi
  useEffect(() => {
    try {
      if (Object.keys(firebaseConfig).length === 0) {
          console.error("Firebase config is missing or empty.");
          setLoading(false);
          return;
      }
      
      const app = initializeApp(firebaseConfig);
      const firestore = getFirestore(app);
      const authInstance = getAuth(app);
      setDb(firestore);
      setAuth(authInstance);

      const handleAuth = async () => {
        try {
            const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
            if (initialAuthToken) {
                await signInWithCustomToken(authInstance, initialAuthToken);
            } else {
                await signInAnonymously(authInstance);
            }
        } catch (error) {
            console.error("Firebase Auth Error:", error);
            // Fallback: If auth fails, try to proceed anonymously
            await signInAnonymously(authInstance);
        }
      };

      onAuthStateChanged(authInstance, (user) => {
        if (user) {
          setUserId(user.uid);
          setLoading(false);
          // 2. Inisialisasi Data Default jika user baru
          initializeData(firestore, user.uid);
        } else {
          setUserId(null);
          setLoading(false);
        }
      });
      
      handleAuth();

    } catch (error) {
      console.error("Failed to initialize Firebase:", error);
      setLoading(false);
    }
  }, []);

  // Fungsi untuk Inisialisasi Data Default di Firestore
  const initializeData = async (firestore, uid) => {
    // Menyimpan data di path pribadi pengguna
    const docRef = doc(firestore, 'artifacts', appId, 'users', uid, 'data', 'restaurant_list');
    
    try {
      // Menggunakan setDoc dengan merge: true untuk memastikan dokumen ada tanpa menimpa
      await setDoc(docRef, { restaurants: DUMMY_RESTAURANTS, created: new Date().toISOString() }, { merge: true });
      console.log("Default restaurant list initialized/confirmed in Firestore.");
    } catch (e) {
      console.error("Error setting initial document:", e);
    }
  };

  // 3. Ambil Data Real-time (Firestore)
  useEffect(() => {
    if (db && userId) {
      // Path Firestore untuk data pribadi pengguna
      const docPath = doc(db, 'artifacts', appId, 'users', userId, 'data', 'restaurant_list');
      
      const unsubscribe = onSnapshot(docPath, (docSnapshot) => {
        if (docSnapshot.exists()) {
          const data = docSnapshot.data();
          if (data && data.restaurants) {
            // Data disortir di memori
            const sortedRestaurants = data.restaurants.sort((a, b) => b.rating - a.rating);
            setRestaurants(sortedRestaurants);
          } else {
             setRestaurants(DUMMY_RESTAURANTS);
          }
        } else {
          console.log("No restaurant data found for this user. Using dummy data.");
          setRestaurants(DUMMY_RESTAURANTS);
        }
      }, (error) => {
        console.error("Firestore listen error:", error);
        setRestaurants(DUMMY_RESTAURANTS);
      });

      return () => unsubscribe(); // Cleanup listener saat komponen unmount
    }
  }, [db, userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center">
          <Loader size={48} className={`animate-spin ${COLORS.primary}`} />
          <p className="mt-4 text-gray-600">Memuat Aplikasi & Melakukan Autentikasi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <div className="max-w-screen-md mx-auto">
        <Header userId={userId} />
        
        {/* Konten Utama dengan Scrolling */}
        <div className="pb-10 overflow-y-auto">
          <SearchBar />

          <p className="text-xl font-bold text-gray-800 mb-4 mt-2 px-5">Penawaran Hari Ini</p>
          <SpecialDealCard />

          <p className="text-xl font-bold text-gray-800 mb-4 px-5">Kategori Populer</p>
          <div className="flex overflow-x-auto pb-4 pl-5 no-scrollbar">
            {categories.map((item) => (
              <CategoryItem key={item.id} item={item} />
            ))}
          </div>
          
          <div className={`h-px ${COLORS.borderGray} mx-5 my-4`} />
          
          <p className="text-xl font-bold text-gray-800 mb-4 mt-4 px-5">Restoran Terdekat</p>
          {restaurants.map((item) => (
            <RestaurantCard key={item.id} item={item} />
          ))}
          
          <div className="flex justify-end mt-4 px-5">
            <button onClick={() => console.log(''Lihat Semua Restoran' clicked')} className={`flex items-center ${COLORS.primary} font-bold text-sm hover:text-green-700 transition duration-150`}>
                Lihat Semua Restoran
                <ChevronRight size={14} className="ml-1" />
            </button>
          </div>

        </div>
      </div>
      
      {/* CSS untuk menyembunyikan scrollbar di kategori (Web-specific) */}
      <style>{`
        /* Hide scrollbar for Chrome, Safari and Opera */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }

        /* Hide scrollbar for IE, Edge and Firefox */
        .no-scrollbar {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
        }
      `}</style>
    </div>
  );
};

export default GoHantarApp;