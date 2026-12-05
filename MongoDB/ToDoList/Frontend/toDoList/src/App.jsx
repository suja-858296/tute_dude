import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API_URL = 'http://localhost:5000/api/todos'
function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  const fetchTodos = async () => {
    try {
      const response = await axios.get(API_URL);
      const data = response.data.data || response.data; 

      const list = Array.isArray(data) 
      ? data
      :Array.isArray(data?.todos) 
      ? data.todos 
      :Array.isArray(data?.data)
      ? data.data 
      : [];

      setTodos(list);
    }catch (error) {
      console.error('Error fetching todos:', error);
      setTodos([]);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    if (newTodo.trim() === '') return;

    try {
      const response = await axios.post(API_URL, { title: newTodo });
      setTodos([...todos, response.data]);
      setNewTodo('');
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const handleToggleTodo = async (todo) => {
    const id = todo._id || todo.id;
    try {
      const response = await axios.put(`${API_URL}/${id}`, { completed: !todo.completed });
      setTodos(todos.map(t => (t._id === id ? response.data : t)));
    } catch (error) {
      console.error('Error toggling todo:', error);
    }
  };
  const handleDeleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      await fetchTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  return (
    <>
      <div>
        <h1 className='Heading'>Todo List</h1>
        <p className='sub-heading'>Welcome to your Todo List!</p>
        <form onSubmit={handleAddTodo}>
          <input className='todo-input' type="text" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} required />
          <button className='add-button' type="submit">Add Todo</button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => {
            const id = todo._id || todo.id;
            const text = todo.title || todo.task || todo.name || 'Untitled';

            return (
              <li key={id} className="todo-item">
                <span
                  onClick={() => handleToggleTodo(todo)}
                  style={{
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    cursor: 'pointer',
                  }}
                >
                  {text}
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteTodo(id)}
                  className="delete-button"
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default App
