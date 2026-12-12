import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export async function saveSession(uid, childId, module, score, total) {
    try {
        await addDoc(collection(db, 'users', uid, 'children', childId, 'sessions'), {
            module,
            score,
            total,
            createdAt: serverTimestamp(),
        });
    } catch (err) {
        console.error('Could not save progress:', err);
    }
}