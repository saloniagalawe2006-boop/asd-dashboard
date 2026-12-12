import { Link } from 'react-router-dom';
import { useChild } from '../ChildContext';

function Home() {
    const { activeChild } = useChild();

    const modules = activeChild
        ? activeChild.modules
        : { play: true, myday: true, talk: true };

    return (
        <div className="home">
            <h1>
                {activeChild
                    ? `Hello ${activeChild.avatar} ${activeChild.name}!`
                    : 'Hello!'}{' '}
                What do you want to do?
            </h1>

            <div className="menu">
                {modules.play && (
                    <Link to="/play" className="big-btn blue">🧩 Play</Link>
                )}
                {modules.myday && (
                    <Link to="/my-day" className="big-btn green">📅 My Day</Link>
                )}
                {modules.talk && (
                    <Link to="/talk" className="big-btn yellow">🗣️ Talk</Link>
                )}
            </div>

            <Link to="/dashboard" className="adult-link">
                👨‍👩‍👧 Parent / Teacher
            </Link>
        </div>
    );
}

export default Home;