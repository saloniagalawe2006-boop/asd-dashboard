import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from 'react';
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { useAuth } from './AuthContext';

const ChildContext = createContext(null);

export function ChildProvider({ children }) {
    const { user } = useAuth();
    const [kids, setKids] = useState([]);
    const [activeId, setActiveId] = useState(() =>
        localStorage.getItem('activeChildId')
    );
    const [loading, setLoading] = useState(false);

    const loadKids = useCallback(async () => {
        if (!user) {
            setKids([]);
            return;
        }
        setLoading(true);
        try {
            const snap = await getDocs(collection(db, 'users', user.uid, 'children'));
            setKids(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        loadKids();
    }, [loadKids]);

    const activeChild = kids.find((k) => k.id === activeId) || kids[0] || null;

    function selectChild(id) {
        setActiveId(id);
        localStorage.setItem('activeChildId', id);
    }

    async function addKid(name, avatar) {
        const ref = await addDoc(collection(db, 'users', user.uid, 'children'), {
            name,
            avatar,
            difficulty: 'easy',
            modules: { play: true, myday: true, talk: true },
        });
        await loadKids();
        selectChild(ref.id);
    }

    async function updateKid(id, data) {
        await updateDoc(doc(db, 'users', user.uid, 'children', id), data);
        await loadKids();
    }

    async function removeKid(id) {
        await deleteDoc(doc(db, 'users', user.uid, 'children', id));
        await loadKids();
    }

    return (
        <ChildContext.Provider
            value={{ kids, activeChild, loading, selectChild, addKid, updateKid, removeKid }}
        >
            {children}
        </ChildContext.Provider>
    );
}

export function useChild() {
    return useContext(ChildContext);
}