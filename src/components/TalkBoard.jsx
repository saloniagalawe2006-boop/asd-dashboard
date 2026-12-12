import { useState } from 'react';
import { categories } from '../data/cards';

function TalkBoard() {
    const [soundOn, setSoundOn] = useState(true);
    const [category, setCategory] = useState(categories[0].key);
    const [strip, setStrip] = useState([]);

    const activeCategory = categories.find((c) => c.key === category);

    function speak(text) {
        if (!soundOn || !text) return;
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.8;
        utterance.lang = 'en-US';
        window.speechSynthesis.speak(utterance);
    }

    function addCard(card) {
        if (strip.length >= 6) return;
        setStrip([...strip, card]);
        speak(card.say);
    }

    function undo() {
        setStrip(strip.slice(0, -1));
    }

    function clearAll() {
        setStrip([]);
        window.speechSynthesis?.cancel();
    }

    function speakSentence() {
        speak(strip.map((c) => c.say).join(' '));
    }

    return (
        <div className="talk">
            <button className="sound-btn" onClick={() => setSoundOn(!soundOn)}>
                {soundOn ? '🔊 Sound on' : '🔇 Sound off'}
            </button>

            <div className="strip" aria-live="polite">
                {strip.length === 0 ? (
                    <span className="strip-hint">Tap pictures to make a sentence</span>
                ) : (
                    strip.map((card, i) => (
                        <span key={i} className="strip-card">
                            <span className="strip-emoji">{card.emoji}</span>
                            <span>{card.label}</span>
                        </span>
                    ))
                )}
            </div>

            <div className="strip-actions">
                <button
                    className="action-btn"
                    onClick={speakSentence}
                    disabled={strip.length === 0}
                >
                    🔊 Speak
                </button>
                <button className="sound-btn" onClick={undo} disabled={strip.length === 0}>
                    ↩️ Undo
                </button>
                <button className="sound-btn" onClick={clearAll} disabled={strip.length === 0}>
                    🗑️ Clear
                </button>
            </div>

            <div className="tabs">
                {categories.map((c) => (
                    <button
                        key={c.key}
                        className={c.key === category ? 'tab active' : 'tab'}
                        onClick={() => setCategory(c.key)}
                    >
                        {c.label}
                    </button>
                ))}
            </div>

            <div className="card-grid">
                {activeCategory.cards.map((card) => (
                    <button key={card.id} className="talk-card" onClick={() => addCard(card)}>
                        <span className="talk-emoji">{card.emoji}</span>
                        <span className="talk-label">{card.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default TalkBoard;