import './task.css'

const Task = ({ title, priority, setTasks }) => {
    const handleDelete = () => {
        setTasks(previousTasks => previousTasks.filter(task => task.title !== title));
    }

    return (
        <li className="task-item">
            <div className="task-info">
                <span className={`task-priority ${priority.toLowerCase()}`}>{priority}</span>
                <span className="task-title">{title}</span>
            </div>
            <button className="delete-task" onClick={handleDelete}>Delete</button>
        </li>
    )
};

export default Task;