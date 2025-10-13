
import { Request, Response } from 'express';
// Kita perlu cara untuk mengakses data buddy. Untuk saat ini, kita impor langsung.
// Di aplikasi nyata, ini akan berasal dari database.
import { availableBuddies } from '../server'; 

// Untuk menyimpan pesanan di memori (sebagai pengganti database)
const orders: any[] = [];

export const createOrder = (req: Request, res: Response) => {
    const { buddyId, origin, destination } = req.body;

    // Cari buddy berdasarkan ID
    const buddy = availableBuddies.find(b => b.id === buddyId);

    if (!buddy) {
        return res.status(404).json({ message: 'Buddy tidak ditemukan' });
    }

    // Buat objek pesanan baru
    const newOrder = {
        id: `order-${Date.now()}`,
        buddy: buddy, // Sertakan seluruh objek buddy
        origin: origin,
        destination: destination,
        status: 'pending',
        createdAt: new Date(),
    };

    // Simpan pesanan baru di memori
    orders.push(newOrder);
    console.log("Pesanan Baru Dibuat:", newOrder);

    // Kembalikan data pesanan yang baru dibuat
    res.status(201).json(newOrder);
};

export const getOrder = (req: Request, res: Response) => {
    const { id } = req.params;
    const order = orders.find(o => o.id === id);

    if (order) {
        res.status(200).json(order);
    } else {
        res.status(404).json({ message: 'Pesanan tidak ditemukan' });
    }
};
