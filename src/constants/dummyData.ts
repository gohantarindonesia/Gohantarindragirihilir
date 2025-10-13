import { Voucher } from "../components/VoucherCard";

export const HOW_TO_GET_POINTS = [
    { id: '1', title: 'Pesanan GoFood', description: 'Dapatkan 1 poin setiap Rp1.000' },
    { id: '2', title: 'Perjalanan GoRide/GoCar', description: 'Dapatkan 1 poin setiap 1 km' },
    { id: '3', title: 'Top Up GoPay', description: 'Bonus poin untuk top up di atas Rp100.000' },
    { id: '4', title: 'Bayar Tagihan', description: 'Poin untuk setiap transaksi pembayaran' },
];

export const DUMMY_VOUCHERS: Voucher[] = [
    { id: 'v1', name: 'Diskon GoFood Rp20.000', points: 5000, image: 'https://d2p8e3mfszu1s5.cloudfront.net/images/promo/gofood-20000-promo.png' },
    { id: 'v2', name: 'Cashback GoRide 50%', points: 7500, image: 'https://d2p8e3mfszu1s5.cloudfront.net/images/promo/goride-cashback-50.png' },
    { id: 'v3', name: 'Potongan Tagihan Listrik Rp10.000', points: 4000, image: 'https://d2p8e3mfszu1s5.cloudfront.net/images/promo/pln-10000-promo.png' },
    { id: 'v4', name: 'Gratis Ongkir GoMart', points: 3000, image: 'https://d2p8e3mfszu1s5.cloudfront.net/images/promo/gomart-free-shipping.png' },
];