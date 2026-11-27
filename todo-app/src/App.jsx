import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
    setHasLoaded(true);
  }, []);

  // Save todos to localStorage whenever todos changes
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, hasLoaded]);

  // Add a new todo
  const handleAddTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  // Toggle the done property
  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  // Filter out the deleted todo
  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completedCount = todos.filter((todo) => todo.done).length;
  const progressPercent =
    todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <div className="app-card">
      <header className="app-header">
        <div>
          <h1>My Tasks</h1>
          <p className="subtitle">Stay focused, one step at a time</p>
        </div>
        <span className="counter-badge">
          {completedCount} / {todos.length} done
        </span>
      </header>

      {todos.length > 0 && (
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
          placeholder="What needs to be done?"
        />
        <button className="add-btn" onClick={handleAddTodo}>
          + Add
        </button>
      </div>

      {todos.length === 0 ? (
        <div className="empty-state">
          <p>No tasks yet. Add one above to get started.</p>
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.done ? 'is-done' : ''}`}
            >
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => handleToggleTodo(todo.id)}
                />
                <span
                  className="todo-text"
                  style={{
                    textDecoration: todo.done ? 'line-through' : 'none',
                  }}
                >
                  {todo.text}
                </span>
              </label>

              <button
                className="delete-btn"
                onClick={() => handleDeleteTodo(todo.id)}
                aria-label="Delete todo"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;