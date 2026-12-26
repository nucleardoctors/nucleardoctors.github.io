// Notes et commentaires communs à l'équipe, dans Firestore :
// notes/{uid} = { n: { idFiche: 0..5 } }, un document par votant ;
// commentaires/{auto} = { fiche, uid, nom, texte, date }.
import { initializeApp } from './vendor/firebase/firebase-app.js';
import { getAuth, onAuthStateChanged, signInWithPopup, signOut, GoogleAuthProvider } from './vendor/firebase/firebase-auth.js';
import { getFirestore, collection, doc, getDocs, setDoc, addDoc, deleteDoc, deleteField, serverTimestamp } from './vendor/firebase/firebase-firestore-lite.js';

// onChange reçoit { status: 'out' | 'loading' | 'in' | 'denied' | 'error', uid, email, votes: { uid: { idFiche: note } },
// comments: [{ id, fiche, uid, nom, texte, date }] }
export function start(config, onChange) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);

  onAuthStateChanged(auth, async (user) => {
    if (!user) return onChange({ status: 'out', votes: {}, comments: [] });
    const who = { uid: user.uid, email: user.email, votes: {}, comments: [] };
    onChange({ ...who, status: 'loading' });
    let next;
    try {
      const [snap, csnap] = await Promise.all([getDocs(collection(db, 'notes')), getDocs(collection(db, 'commentaires'))]);
      const votes = {};
      snap.forEach((d) => { votes[d.id] = d.data().n || {}; });
      next = { ...who, status: 'in', votes, comments: csnap.docs.map((d) => ({ ...d.data(), id: d.id, date: d.data().date.toDate() })) };
    } catch (e) {
      next = { ...who, status: e.code === 'permission-denied' ? 'denied' : 'error' };
    }
    if (auth.currentUser && auth.currentUser.uid === user.uid) onChange(next);
  });

  return {
    signIn: () => signInWithPopup(auth, new GoogleAuthProvider()),
    signOut: () => signOut(auth),
    // note = 0 à 5, ou null pour effacer
    save: (id, note) => setDoc(doc(db, 'notes', auth.currentUser.uid),
      { n: { [id]: note === null ? deleteField() : note } }, { merge: true }),
    async addComment(fiche, texte) {
      const { claims } = await auth.currentUser.getIdTokenResult();
      const c = { fiche, uid: auth.currentUser.uid, nom: claims.name || claims.email, texte };
      const ref = await addDoc(collection(db, 'commentaires'), { ...c, date: serverTimestamp() });
      return { ...c, id: ref.id, date: new Date() };
    },
    removeComment: (id) => deleteDoc(doc(db, 'commentaires', id))
  };
}
