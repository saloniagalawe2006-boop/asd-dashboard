import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    collection,
    getDocs,
    limit,
    orderBy,
    query,
} from 'firebase/firestore';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { db } from '../firebase';
import { useAuth } from '../AuthContext';
import { useChild } from '../ChildContext';
import BackButton from '../components/BackButton';

function Dashboard() {
    const { user, logout } = useAuth();
    const { kids, activeChild, selectChild } = useChild();
    const navigate = useNavigate();
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!activeChild) {
            setSessions([]);
            setLoading(false);
            return;
        }
        async function load() {
            setLoading(true);
            setError('');
            try {
                const q = query(
                    collection(
                        db,
                        'users',
                        user.uid,
                        'children',
                        activeChild.id,
                        'sessions'
                    ),
                    orderBy('createdAt', 'desc'),
                    limit(20)
                );
                const snap = await getDocs(q);
                setSessions(snap.docs.map((d) => d.data()).reverse());
            } catch (err) {
                console.error(err);
                setError('Could not load progress.');
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [user.uid, activeChild?.id]);

    async function handleLogout() {
        await logout();
        navigate('/');
    }

    const chartData = sessions.map((s, i) => ({
        name: `Game ${i + 1}`,
        accuracy: Math.round((s.score / s.total) * 100),
    }));

    const totalStars = sessions.reduce((sum, s) => sum + s.score, 0);
    const average = chartData.length
        ? Math.round(
            chartData.reduce((sum, c) => sum + c.accuracy, 0) / chartData.length
        )
        : 0;

    return (
        <div className="page">
            <BackButton />
            <h1>📊 Dashboard</h1>
            <p>
                Logged in as: <strong>{user.email}</strong>
            </p>

            {kids.length === 0 ? (
                <p>
                    No children yet. <Link to="/children">Add a child</Link> first.
                </p>
            ) : (
                <>
                    <label>
                        Showing progress for:{' '}
                        <select
                            value={activeChild?.id}
                            onChange={(e) => selectChild(e.target.value)}
                        >
                            {kids.map((k) => (
                                <option key={k.id} value={k.id}>
                                    {k.avatar} {k.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <p>
                        <Link to="/children">Manage children</Link>
                    </p>
                </>
            )}

            {loading && <p>Loading progress...</p>}
            {error && <p className="error">{error}</p>}

            {!loading && !error && activeChild && sessions.length === 0 && (
                <p>
                    No games played yet. Let {activeChild.name} play a Match game while
                    you are logged in.
                </p>
            )}

            {sessions.length > 0 && (
                <>
                    <div className="stats">
                        <div className="stat">
                            <span className="stat-num">{sessions.length}</span>
                            <span>Games played</span>
                        </div>
                        <div className="stat">
                            <span className="stat-num">{average}%</span>
                            <span>Average accuracy</span>
                        </div>
                        <div className="stat">
                            <span className="stat-num">{totalStars} ⭐</span>
                            <span>Total stars</span>
                        </div>
                    </div>

                    <div className="chart-box"></div>
                    <div className="chart-box"></div>
                    <div className="chart-box">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" />
                                <YAxis domain={[0, 100]} unit="%" />
                                <Tooltip />
                                <Bar dataKey="accuracy" fill="#7fc4e3" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </>
            )}

            <button className="action-btn" onClick={handleLogout}>
                Log out
            </button>
        </div>
    );
}

export default Dashboard;