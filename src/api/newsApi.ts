import { Article } from '../types';

/**
 * Data dummy ini sekarang berada di lapisan API.
 * Ini mensimulasikan data mentah yang akan Anda dapatkan dari backend.
 */
const DUMMY_ARTICLES: Article[] = [
  { id: '1', title: 'Diskon Besar GoFood: Pesta Makan Hemat Seharian!', source: 'GoFood Blog', date: '12 Jam lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/gofood-promo.jpg', category: 'Promo' },
  { id: '2', title: 'Jalanan Jakarta Kembali Macet di Hari Kerja Pertama', source: 'CNN Indonesia', date: '2 Jam lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/jakarta-traffic.jpg', category: 'Berita' },
  { id: '3', title: 'Film Terbaru "Ancika 1995" Tembus 1 Juta Penonton', source: 'Detik Hot', date: '1 Hari lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/ancika-movie.jpg', category: 'Hiburan' },
  { id: '4', title: 'Tips Tampil Stylish dengan Budget Terbatas ala Gojek', source: 'Gojek Lifestyle', date: '3 Hari lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/fashion-tips.jpg', category: 'Gaya Hidup' },
  { id: '5', title: 'Cashback 50% untuk Perjalanan GoRide ke Kantor', source: 'GoPay Promo', date: 'Baru saja', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/goride-promo.jpg', category: 'Promo' },
  { id: '6', title: 'Pemerintah Umumkan Aturan Baru Ganjil Genap', source: 'Kompas.com', date: '5 Jam lalu', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/ganjil-genap.jpg', category: 'Berita' },
  { id: '7', title: 'Rekomendasi Kafe \'Work From Anywhere\' di Jakarta Selatan', source: 'Gojek Guide', date: 'Kemarin', imageUrl: 'https://d2p8e3mfszu1s5.cloudfront.net/images/news/wfc-cafe.jpg', category: 'Gaya Hidup' },
];

/**
 * Mensimulasikan pemanggilan API untuk mengambil semua artikel berita.
 * Di aplikasi nyata, ini akan menjadi pemanggilan `fetch` atau `axios` ke backend Anda.
 * @returns Promise yang resolve dengan array artikel.
 */
export const getNews = (): Promise<Article[]> => {
  console.log('API Layer: Mengambil data berita...');
  return new Promise(resolve => {
    setTimeout(() => {
      console.log('API Layer: Data berhasil diterima.');
      resolve(DUMMY_ARTICLES);
    }, 1000); // Mensimulasikan jeda jaringan
  });
};
