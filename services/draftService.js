import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  updateDoc, 
  doc,
  serverTimestamp,
  orderBy,
  limit
} from 'firebase/firestore';
import { db } from '../firebaseConfig';

// Heroes data
export const HEROES = [
  { id: 1, name: 'Quillen', role: 'Assassin', imageUrl: 'https://cdn.example.com/heroes/quillen.png' },
  { id: 2, name: 'Zill', role: 'Assassin', imageUrl: 'https://cdn.example.com/heroes/zill.png' },
  { id: 3, name: 'Elandor', role: 'Mage', imageUrl: 'https://cdn.example.com/heroes/elandor.png' },
  { id: 4, name: 'Thane', role: 'Tank', imageUrl: 'https://cdn.example.com/heroes/thane.png' },
  { id: 5, name: 'Peura', role: 'Support', imageUrl: 'https://cdn.example.com/heroes/peura.png' },
  // Add more heroes as needed
];

// Save draft to Firestore
export const saveDraft = async (userId, draftData) => {
  try {
    const docRef = await addDoc(collection(db, 'drafts'), {
      userId,
      ...draftData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving draft:', error);
    throw error;
  }
};

// Get user's draft history
export const getUserDrafts = async (userId) => {
  try {
    const q = query(
      collection(db, 'drafts'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting drafts:', error);
    return [];
  }
};

// Get draft by ID
export const getDraftById = async (draftId) => {
  try {
    const docRef = doc(db, 'drafts', draftId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting draft:', error);
    return null;
  }
};

// Save user statistics
export const saveUserStats = async (userId, stats) => {
  try {
    const q = query(collection(db, 'userStats'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      // Create new stats document
      await addDoc(collection(db, 'userStats'), {
        userId,
        ...stats,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    } else {
      // Update existing stats
      const docRef = querySnapshot.docs[0].ref;
      await updateDoc(docRef, {
        ...stats,
        updatedAt: serverTimestamp()
      });
    }
  } catch (error) {
    console.error('Error saving stats:', error);
    throw error;
  }
};

// Get user statistics
export const getUserStats = async (userId) => {
  try {
    const q = query(collection(db, 'userStats'), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      return querySnapshot.docs[0].data();
    }
    return null;
  } catch (error) {
    console.error('Error getting stats:', error);
    return null;
  }
};

// Get all heroes
export const getAllHeroes = () => {
  return HEROES;
};

// Get heroes by role
export const getHeroesByRole = (role) => {
  return HEROES.filter(hero => hero.role === role);
};
