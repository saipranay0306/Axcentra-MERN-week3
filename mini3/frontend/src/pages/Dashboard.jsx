import React, { useState, useEffect } from 'react';
import API from '../api/axiosInstance';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [file, setFile] = useState(null);

    const fetchTasks = async () => {
        const { data } = await API.get('/tasks');
        setTasks(data);
    };

    useEffect(() => { fetchTasks(); }, []);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('title', title);
        if (file) formData.append('image', file);

        await API.post('/tasks', formData);
        setTitle('');
        setFile(null);
        fetchTasks();
    };

    return (
        <div className="container">
            <h2>Task Manager</h2>
            <form onSubmit={handleCreateTask}>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task Title" required />
                <input type="file" onChange={(e) => setFile(e.target.files[0])} />
                <button type="submit">Create Task</button>
            </form>

            <div className="task-list">
                {tasks.map(task => (
                    <div key={task._id} className="task-card">
                        <h3>{task.title}</h3>
                        {task.image && <img src={`http://localhost:5000/${task.image}`} alt="task" width="100" />}
                        <button onClick={async () => { await API.delete(`/tasks/${task._id}`); fetchTasks(); }}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;