import { useState } from 'react';
import { defaultSchedule } from '../data/schedule';

function Schedule() {
    const [tasks, setTasks] = useState(
        defaultSchedule.map((task) => ({ ...task, done: false }))
    );

    function toggleTask(id) {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task
            )
        );
    }

    const doneCount = tasks.filter((task) => task.done).length;
    const allDone = doneCount === tasks.length;
    const nextTask = tasks.find((task) => !task.done);

    return (
        <div className="schedule">
            <p className="progress">
                {doneCount} of {tasks.length} done
            </p>

            {allDone ? (
                <p className="message">🌟 You finished your day! Well done!</p>
            ) : (
                <p className="message">Next: {nextTask.emoji} {nextTask.label}</p>
            )}

            <ul className="task-list">
                {tasks.map((task) => (
                    <li key={task.id}>
                        <button
                            className={task.done ? 'task done' : 'task'}
                            onClick={() => toggleTask(task.id)}
                        >
                            <span className="task-emoji">{task.emoji}</span>
                            <span className="task-label">{task.label}</span>
                            <span className="task-check">{task.done ? '✅' : '⬜'}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Schedule;