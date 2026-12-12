import BackButton from '../components/BackButton';
import MatchGame from '../components/MatchGame';

function Play() {
    return (
        <div className="page">
            <BackButton />
            <h1>🧩 Match the Picture</h1>
            <MatchGame />
        </div>
    );
}

export default Play;