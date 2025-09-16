
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getFirebaseInstances } from '@/lib/firebase';
import type { Personaje } from './types';

// This function can only be called on the client side.
export async function getPlayerData(userId: string): Promise<Personaje | null> {
  const { db } = getFirebaseInstances();
  const playerDocRef = doc(db, 'players', userId);
  const docSnap = await getDoc(playerDocRef);

  if (docSnap.exists()) {
    return docSnap.data() as Personaje;
  } else {
    return null;
  }
}

// This function can only be called on the client side.
export async function updatePlayerData(userId: string, data: Personaje): Promise<void> {
  const { db } = getFirebaseInstances();
  const playerDocRef = doc(db, 'players', userId);
  await setDoc(playerDocRef, data, { merge: true });
}
