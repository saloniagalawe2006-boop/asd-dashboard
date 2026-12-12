import { useState } from 'react';
import { useChild } from '../ChildContext';
import BackButton from '../components/BackButton';

const AVATARS = ['🦁', '🐼', '🐰', '🦊', '🐯', '🐸', '🦄', '🐧'];
const DIFFICULTIES = ['easy', 'medium', 'hard'];
const MODULES = [
    { key: 'play', label: '🧩 Play' },
    { key: 'myday', label: '📅 My Day' },
    { key: 'talk', label: '🗣️ Talk' },
];

function Children() {
    const { kids, activeChild, selectChild, addKid, updateKid, removeKid } =
        useChild();
    const [name, setName] = useState('');
    const [avatar, setAvatar] = useState(AVATARS[0]);
    const [busy, setBusy] = useState(false);

    async function handleAdd(e) {
        e.preventDefault();
        if (!name.trim()) return;
        setBusy(true);
        try {
            await addKid(name.trim(), avatar);
            setName('');
        } finally {
            setBusy(false);
        }
    }

    function toggleModule(kid, key) {
        updateKid(kid.id, { modules: { ...kid.modules, [key]: !kid.modules[key] } });
    }

    function handleDelete(kid) {
        if (window.confirm(`Remove ${kid.name}?`)) removeKid(kid.id);
    }

    return (
        <div className="page">
            <BackButton />
            <h1>👧 Children</h1>
            <p className="note">Use a nickname. Do not enter a real full name.</p>

            <form className="auth-form" onSubmit={handleAdd}>
                <input
                    placeholder="Nickname"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={20}
                />
                <div className="avatar-row">
                    {AVATARS.map((a) => (
                        <button
                            type="button"
                            key={a}
                            className={a === avatar ? 'avatar picked' : 'avatar'}
                            onClick={() => setAvatar(a)}
                            aria-label={`Choose avatar ${a}`}
                        >
                            {a}
                        </button>
                    ))}
                </div>
                <button type="submit" className="action-btn" disabled={busy}>
                    Add child
                </button>
            </form>

            {kids.map((kid) => (
                <div
                    key={kid.id}
                    className={
                        activeChild && activeChild.id === kid.id ? 'kid-card active' : 'kid-card'
                    }
                >
                    <h2>
                        {kid.avatar} {kid.name}
                    </h2>

                    <label>
                        Difficulty:{' '}
                        <select
                            value={kid.difficulty}
                            onChange={(e) => updateKid(kid.id, { difficulty: e.target.value })}
                        >
                            {DIFFICULTIES.map((d) => (
                                <option key={d} value={d}>
                                    {d}
                                </option>
                            ))}
                        </select>
                    </label>

                    <div className="module-row">
                        {MODULES.map((m) => (
                            <label key={m.key}>
                                <input
                                    type="checkbox"
                                    checked={kid.modules[m.key]}
                                    onChange={() => toggleModule(kid, m.key)}
                                />{' '}
                                {m.label}
                            </label>
                        ))}
                    </div>

                    <div className="kid-actions">
                        <button className="sound-btn" onClick={() => selectChild(kid.id)}>
                            Use this child
                        </button>
                        <button className="sound-btn" onClick={() => handleDelete(kid)}>
                            Remove
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Children;