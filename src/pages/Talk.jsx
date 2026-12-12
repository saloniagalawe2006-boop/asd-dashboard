import BackButton from '../components/BackButton';
import TalkBoard from '../components/TalkBoard';

function Talk() {
    return (
        <div className="page">
            <BackButton />
            <h1>🗣️ Talk</h1>
            <TalkBoard />
        </div>
    );
}

export default Talk;