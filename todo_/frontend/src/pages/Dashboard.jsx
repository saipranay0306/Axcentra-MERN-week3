import { useState, useEffect } from 'react';
import API from '../api/axiosInstance';
import '../App.css'; // Link to your styles

const Dashboard = () => {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  const fetchTodos = async () => {
    try {
      const { data } = await API.get('/todos');
      setTodos(data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  useEffect(() => { 
    fetchTodos(); 
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!task) return;
    await API.post('/todos', { task });
    setTask('');
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await API.delete(`/todos/${id}`);
    fetchTodos();
  };

  return (
    <div className="container">
      <h1>My Tasks</h1>
      <form onSubmit={addTodo}>
        <input 
          value={task} 
          onChange={(e) => setTask(e.target.value)} 
          placeholder="Add a new task..." 
        />
        <button type="submit">Add Task</button>
      </form>
      
      <ul>
        {todos.map(t => (
          <li key={t._id}>
            <span>{t.task}</span>
            <button className="delete-btn" onClick={() => deleteTodo(t._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;