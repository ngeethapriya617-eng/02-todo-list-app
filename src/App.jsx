import { useState } from 'react';
import './App.css'; 
import TodoItem from './TodoItem.jsx'; 

let nextId = 0; 

function App() {
  
  const [todos, setTodos] = useState([
    { id: nextId++, text: 'Learn React Hooks', done: false },
    { id: nextId++, text: 'Start To-Do List Project', done: true },
    { id: nextId++, text: 'Master Array State', done: false },
  ]);
  const [text, setText] = useState(''); 

  function handleAddTodo() {
    if (!text.trim()) return; 

    setTodos([
      ...todos,
      { id: nextId++, text: text, done: false } 
    ]);

    setText('');
  }

  function handleDeleteTodo(todoId) {
    setTodos(
      todos.filter(todo => todo.id !== todoId)
    );
  }
  
  function handleToggleTodo(todoId) {
    setTodos(
      todos.map(todo => {
        if (todo.id === todoId) {
          return { ...todo, done: !todo.done }; 
        } else {
          return todo; 
        }
      })
    );
  }
  
  return (
    <div className="card">
      <h1>My To-Do List</h1>
      
      <input
        value={text} 
        onChange={e => setText(e.target.value)}
        placeholder="Add a new task"
      />
      <button onClick={handleAddTodo}>
        Add
      </button>
      
      <ul>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onDelete={handleDeleteTodo}
            onToggle={handleToggleTodo}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
