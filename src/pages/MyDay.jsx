import BackButton from '../components/BackButton';
import Schedule from '../components/Schedule';

function MyDay() {
    return (
        <div className="page">
            <BackButton />
            <h1>📅 My Day</h1>
            <Schedule />
        </div>
    );
}

export default MyDay;