import { useState } from "react";
import Task from "../task/task";

import './dashboard.css';

const Dashboard = () => {
    const [filter, setFilter] = useState('all');
    const [tasks, setTasks] = useState([]);
    const [taskPriority, setTaskPriority] = useState('low');
    const [newTask, setNewTask] = useState('');

    const handleTaskSubmit = (e) => {
        e.preventDefault();

        setTasks([...tasks, { title: newTask, priority: taskPriority }]);
        setNewTask('');
    }

    return (
        <section className="dashboard">
            <h1>✔️ Basic Todo</h1>
            <p className="task-count">{tasks.length} Tasks Registered</p>
            <div className="filter-selector">
                <h2>Filter: </h2>
                <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                    <option value="all">All</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>
            <form className="task-form" onSubmit={handleTaskSubmit}>
                <label htmlFor="task-input">Title: </label>
                <input id="task-input" required type="text" placeholder="Add a new task" value={newTask} onChange={(e) => setNewTask(e.target.value)} />
                <label htmlFor="task-priority">Priority: </label>
                <select id="task-priority" value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)}>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
                <button type="submit">Add Task</button>
            </form>
            <ul className="task-list">
                {tasks.filter((task) => (filter === 'all' || task.priority === filter)).map((task, index) => (
                    <Task key={index} title={task.title} priority={task.priority} setTasks={setTasks} />
                ))}
            </ul>
        </section>
    )
};

export default Dashboard;