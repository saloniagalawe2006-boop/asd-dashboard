import { useState } from 'react';
import { items } from '../data/items';
import { useAuth } from '../AuthContext';
import { useChild } from '../ChildContext';
import { saveSession } from '../progress';

const OPTION_COUNT = { easy: 2, medium: 3, hard: 4 };

function makeOptions(index, count) {
    const correct = items[index];
    const others = items
        .filter((item) => item.id !== correct.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, count - 1);
    return [correct, ...others].sort(() => Math.random() - 0.5);
}

function MatchGame() {
    const { user } = useAuth();
    const { activeChild } = useChild();
    const count = OPTION_COUNT[activeChild?.difficulty || 'medium'];

    const [index, setIndex] = useState(0);
    const [options, setOptions] = useState(() => makeOptions(0, count));
    const [message, setMessage] = useState('');
    const [stars, setStars] = useState(0);
    const [answered, setAnswered] = useState(false);
    const [wrong, setWrong] = useState(false);
    const [finished, setFinished] = useState(false);

    const current = items[index];
    const canSave = user && activeChild;

    function handleChoose(option) {
        if (answered) return;
        if (option.id === current.id) {
            setMessage('🌟 Well done!');
            if (!wrong) setStars(stars + 1);
            setAnswered(true);
        } else {
            setMessage('Try again 🙂');
            setWrong(true);
        }
    }

    function handleNext() {
        const next = index + 1;
        if (next >= items.length) {
            setFinished(true);
            if (canSave) {
                saveSession(user.uid, activeChild.id, 'match', stars, items.length);
            }
            return;
        }
        setIndex(next);
        setOptions(makeOptions(next, count));
        setMessage('');
        setAnswered(false);
        setWrong(false);
    }

    function handleRestart() {
        setIndex(0);
        setOptions(makeOptions(0, count));
        setMessage('');
        setStars(0);
        setAnswered(false);
        setWrong(false);
        setFinished(false);
    }

    if (finished) {
        return (
            <div className="game">
                <h2>🎉 All done!</h2>
                <p className="stars">You got {stars} ⭐</p>
                <p className="note">
                    {canSave ? 'Progress saved ✅' : 'Parent: log in and pick a child to save progress.'}
                </p>
                <button className="action-btn" onClick={handleRestart}>
                    Play again
                </button>
            </div>
        );
    }

    return (
        <div className="game">
            <p className="stars">⭐ {stars}</p>
            <div className="picture">{current.emoji}</div>

            <div className="options">
                {options.map((option) => (
                    <button
                        key={option.id}
                        className="option-btn"
                        onClick={() => handleChoose(option)}
                    >
                        {option.word}
                    </button>
                ))}
            </div>

            <p className="message">{message}</p>

            {answered && (
                <button className="action-btn" onClick={handleNext}>
                    Next ➡️
                </button>
            )}
        </div>
    );
}

export default MatchGame;