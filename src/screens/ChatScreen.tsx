import React, { useState, useCallback, useEffect } from 'react';
import { GiftedChat, IMessage } from 'react-native-gifted-chat';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { collection, addDoc, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';

import { db } from '../services/firebase'; // Pastikan path ini benar
import { FoodStackParamList } from '../navigation/FoodStack';
import { RootState } from '../store/store';

// Mendefinisikan tipe untuk route agar lebih aman
type ChatScreenRouteProp = RouteProp<FoodStackParamList, 'Chat'>;

const ChatScreen = () => {
  const route = useRoute<ChatScreenRouteProp>();
  const { orderId } = route.params; // 1. Ambil orderId dari route

  // 2. Ambil informasi pengguna yang terautentikasi dari Redux store
  const { user } = useSelector((state: RootState) => state.auth);

  const [messages, setMessages] = useState<IMessage[]>([]);

  // useEffect untuk mendengarkan pesan dari Firestore secara real-time
  useEffect(() => {
    // Referensi ke sub-koleksi messages
    const messagesCollectionRef = collection(db, 'chats', orderId, 'messages';
    // Buat query untuk mengurutkan pesan berdasarkan waktu, yang terbaru di atas
    const q = query(messagesCollectionRef, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const newMessages = querySnapshot.docs.map(doc => {
        const data = doc.data();
        // 3. Petakan data dari Firestore ke format IMessage dengan hati-hati
        return {
          _id: doc.id,
          createdAt: (data.createdAt as Timestamp).toDate(), // Konversi Firestore Timestamp ke Date
          text: data.text,
          user: data.user, // Objek user yang disimpan di Firestore
        };
      });
      setMessages(newMessages);
    });

    // Hentikan listener saat komponen tidak lagi digunakan untuk mencegah kebocoran memori
    return () => unsubscribe();
  }, [orderId]); // Jalankan efek ini jika orderId berubah

  // Callback yang dipanggil saat pengguna mengirim pesan
  const onSend = useCallback((newMessages: IMessage[] = []) => {
    const messageToSend = newMessages[0];
    const messagesCollectionRef = collection(db, 'chats', orderId, 'messages');

    // 4. Simpan pesan baru ke Firestore dengan struktur yang benar
    addDoc(messagesCollectionRef, {
      // Jangan simpan _id dari GiftedChat, biarkan Firestore yang membuatnya
      text: messageToSend.text,
      createdAt: Timestamp.fromDate(messageToSend.createdAt as Date), // Gunakan Firestore Timestamp
      user: messageToSend.user, // user object yang disediakan oleh GiftedChat
    });
  }, [orderId]);

  // Jangan render apapun jika user belum dimuat dari Redux
  if (!user) {
    return null; // Atau tampilkan sebuah activity indicator
  }

  return (
    <GiftedChat
      messages={messages}
      onSend={messages => onSend(messages)}
      user={{
        // 5. Sediakan objek user untuk GiftedChat dari data Redux
        _id: user.uid, 
        name: user.displayName || 'Pengguna', 
        // avatar: user.photoURL // (Opsional) jika Anda menyimpan URL foto
      }}
      placeholder="Ketik pesan Anda..."
    />
  );
};

export default ChatScreen;
