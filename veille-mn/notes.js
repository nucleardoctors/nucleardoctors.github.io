// Notes et commentaires en accès libre, dans Firestore :
// notes/{uid} = { n: { idFiche: 0..5 } }, un document par votant ;
// commentaires/{auto} = { fiche, uid, nom, texte, date }.
// uid = identifiant anonyme Firebase propre au navigateur, créé à la première écriture. Le nom est déclaratif.
import { initializeApp } from './vendor/firebase/firebase-app.js';
import { getAuth, signInAnonymously } from './vendor/firebase/firebase-auth.js';
import { getFirestore, collection, doc, query, orderBy, limit, getDocs, setDoc, addDoc, deleteDoc, deleteField, serverTimestamp } from './vendor/firebase/firebase-firestore-lite.js';

// onChange reçoit { status: 'in' | 'error', uid, votes: { uid: { idFiche: note } }, comments: [{ id, fiche, uid, nom, texte, date }] }
export function start(config, onChange) {
  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);
  let pending = null;

  async function identify() {
    await auth.authStateReady();
    if (auth.currentUser) return auth.currentUser.uid;
    pending = pending || signInAnonymously(auth).finally(() => { pending = null; });
    return (await pending).user.uid;
  }

  (async () => {
    try {
      const [votesSnap, commentsSnap] = await Promise.all([
        getDocs(collection(db, 'notes')),
        getDocs(query(collection(db, 'commentaires'), orderBy('date', 'desc'), limit(1000))),
        auth.authStateReady()
      ]);
      const votes = {};
      votesSnap.forEach((d) => { votes[d.id] = d.data().n || {}; });
      const comments = commentsSnap.docs.map((d) => ({ ...d.data(), id: d.id, date: d.data().date.toDate() }));
      onChange({ status: 'in', uid: auth.currentUser ? auth.currentUser.uid : null, votes, comments });
    } catch (e) {
      onChange({ status: 'error', uid: null, votes: {}, comments: [] });
    }
  })();

  return {
    identify,
    // note = 0 à 5, ou null pour effacer
    save: async (id, note) => setDoc(doc(db, 'notes', await identify()),
      { n: { [id]: note === null ? deleteField() : note } }, { merge: true }),
    async addComment(fiche, nom, texte) {
      const c = { fiche, uid: await identify(), nom, texte };
      const ref = await addDoc(collection(db, 'commentaires'), { ...c, date: serverTimestamp() });
      return { ...c, id: ref.id, date: new Date() };
    },
    removeComment: (id) => deleteDoc(doc(db, 'commentaires', id))
  };
}
